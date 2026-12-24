import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyCsrfRequest } from "@/lib/security/csrf";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";
import { applicationPayloadSchema } from "@/lib/security/validation";
import { scanFileMagicBytes, saveVerifiedUpload } from "@/lib/security/fileScan";
import {
  encryptField,
  extractCnicLast4,
  generateTrackingId,
  hashBlindIndex,
  maskCnic,
  maskPhone,
} from "@/lib/security/crypto";
import { insertApplication, writeAuditLog } from "@/lib/db/sqlite";
import { getProgramById } from "@/data/reliefCatalog";

const MAX_FILES_PER_APPLICATION = 4;

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const ipHash = hashBlindIndex(ip, "audit");

  const rate = checkRateLimit("apply", ip, 12, 15 * 60 * 1000);
  if (!rate.allowed) {
    writeAuditLog("APPLICATION_RATE_LIMITED", "BLOCK", ipHash, "Exceeded 15-min application submission cap");
    return NextResponse.json(
      { error: "Too many application attempts. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const csrf = verifyCsrfRequest(request);
  if (!csrf.ok) {
    writeAuditLog("APPLICATION_CSRF_REJECTED", "BLOCK", ipHash, csrf.reason || "CSRF mismatch");
    return NextResponse.json(
      { error: "Security session expired or invalid CSRF token. Please refresh and retry." },
      { status: 403 }
    );
  }

  const contentType = request.headers.get("content-type") || "";
  let rawPayload: unknown;
  const verifiedFiles: {
    storedName: string;
    safeLabel: string;
    sizeBytes: number;
    detectedType: string;
    sha256: string;
  }[] = [];

  try {
    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const payloadStr = formData.get("payload");
      if (typeof payloadStr !== "string") {
        return NextResponse.json({ error: "Missing application payload." }, { status: 400 });
      }
      rawPayload = JSON.parse(payloadStr);

      const files = formData
        .getAll("documents")
        .filter((item): item is File => item instanceof File && item.size > 0);
      if (files.length > MAX_FILES_PER_APPLICATION) {
        return NextResponse.json(
          { error: `You may attach up to ${MAX_FILES_PER_APPLICATION} documents per application.` },
          { status: 400 }
        );
      }

      for (const file of files) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const scan = scanFileMagicBytes(bytes, file.name);
        if (!scan.valid || !scan.detectedType) {
          writeAuditLog("UPLOAD_MAGIC_BYTE_REJECTED", "BLOCK", ipHash, `Rejected file: ${scan.error}`);
          return NextResponse.json(
            { error: `Document rejected (${file.name}): ${scan.error}` },
            { status: 400 }
          );
        }
        const saved = saveVerifiedUpload(bytes, scan.detectedType, file.name);
        verifiedFiles.push({
          ...saved,
          detectedType: scan.detectedType,
        });
      }
    } else {
      rawPayload = await request.json();
    }
  } catch {
    return NextResponse.json({ error: "Malformed request body." }, { status: 400 });
  }

  const parsed = applicationPayloadSchema.safeParse(rawPayload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check your application details.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (typeof data.formStartedAt === "number" && Date.now() - data.formStartedAt < 1800) {
    writeAuditLog("APPLICATION_BOT_TIMING_BLOCK", "BLOCK", ipHash, "Form submitted faster than human threshold");
    return NextResponse.json(
      { error: "Submission rejected by anti-automation check. Please review your details and submit again." },
      { status: 400 }
    );
  }

  const program = getProgramById(data.programId);
  if (!program) {
    return NextResponse.json({ error: "Selected relief program is not recognized." }, { status: 404 });
  }

  const trackingId = generateTrackingId();
  const cnicBlindIndex = hashBlindIndex(data.cnic.replace(/\D/g, ""), "cnic");
  const cnicLast4Hash = hashBlindIndex(extractCnicLast4(data.cnic), `last4:${trackingId}`);
  const maskedCnic = maskCnic(data.cnic);
  const maskedPhone = maskPhone(data.phone);
  const firstName = data.fullName.split(/\s+/)[0].slice(0, 32);

  const sensitiveBundle = JSON.stringify({
    fullName: data.fullName,
    cnic: data.cnic,
    phone: data.phone,
    email: data.email || "",
    city: data.city,
    monthlyIncomePkr: data.monthlyIncomePkr,
    familyMembers: data.familyMembers,
    customAnswers: data.customAnswers,
    checkedDocuments: data.checkedDocuments,
  });

  const encryptedPayload = encryptField(sensitiveBundle);
  const now = new Date().toISOString();

  insertApplication({
    tracking_id: trackingId,
    program_id: program.id,
    category_id: program.categoryId,
    sub_option_id: program.subOptionId,
    cnic_blind_index: cnicBlindIndex,
    cnic_last4_hash: cnicLast4Hash,
    masked_cnic: maskedCnic,
    masked_phone: maskedPhone,
    applicant_first_name: firstName,
    province: data.province,
    encrypted_payload: encryptedPayload,
    uploaded_files_json: JSON.stringify(
      verifiedFiles.map((f) => ({
        safeLabel: f.safeLabel,
        detectedType: f.detectedType,
        sizeBytes: f.sizeBytes,
        storedName: f.storedName,
      }))
    ),
    status: "RECEIVED_ENCRYPTED",
    created_at: now,
    updated_at: now,
    erased_at: null,
  });

  writeAuditLog(
    "APPLICATION_CREATED",
    "INFO",
    ipHash,
    `Created ${trackingId} for ${program.id} (${maskedCnic}, ${verifiedFiles.length} verified files)`
  );

  return NextResponse.json(
    {
      success: true,
      receipt: {
        trackingId,
        programId: program.id,
        programTitle: program.title,
        organizationName: program.organizationName,
        officialPortalUrl: program.officialPortalUrl,
        helpline: program.helpline,
        maskedCnic,
        maskedPhone,
        applicantFirstName: firstName,
        province: data.province,
        uploadedCount: verifiedFiles.length,
        status: "RECEIVED_ENCRYPTED",
        encryptionProtocol: "AES-256-GCM + HMAC-SHA256 Blind Index",
        submittedAt: now,
      },
    },
    { status: 201 }
  );
}
