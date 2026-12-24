import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";
import { verifyCsrfRequest } from "@/lib/security/csrf";
import { trackLookupSchema } from "@/lib/security/validation";
import { hashBlindIndex } from "@/lib/security/crypto";
import { getUploadDir } from "@/lib/security/fileScan";
import {
  findApplicationByTrackingId,
  markApplicationErased,
  writeAuditLog,
  type StoredApplicationRecord,
} from "@/lib/db/sqlite";
import { getProgramById } from "@/data/reliefCatalog";

function verifyDualFactorRow(
  trackingId: string,
  cnicLast4: string
): StoredApplicationRecord | null {
  const row = findApplicationByTrackingId(trackingId);
  if (!row || row.erased_at) return null;

  const expectedHash = hashBlindIndex(cnicLast4, `last4:${trackingId}`);
  const a = Buffer.from(row.cnic_last4_hash, "utf8");
  const b = Buffer.from(expectedHash, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  return row;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const ipHash = hashBlindIndex(ip, "audit");

  const rate = checkRateLimit("track", ip, 20, 15 * 60 * 1000);
  if (!rate.allowed) {
    writeAuditLog("TRACK_RATE_LIMITED", "BLOCK", ipHash, "Exceeded tracking lookup rate limit");
    return NextResponse.json(
      { error: "Too many tracking requests. Please wait before trying again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = trackLookupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid Tracking ID and the last 4 digits of your CNIC." },
      { status: 400 }
    );
  }

  const { trackingId, cnicLast4 } = parsed.data;
  const row = verifyDualFactorRow(trackingId, cnicLast4);

  if (!row) {
    writeAuditLog("TRACK_LOOKUP_MISS", "WARN", ipHash, `Failed lookup for ${trackingId}`);
    return NextResponse.json(
      { error: "No active application matched this Tracking ID and CNIC last-4 digits." },
      { status: 404 }
    );
  }

  const program = getProgramById(row.program_id);
  let filesCount = 0;
  try {
    const arr = JSON.parse(row.uploaded_files_json) as unknown[];
    filesCount = Array.isArray(arr) ? arr.length : 0;
  } catch {
    filesCount = 0;
  }

  writeAuditLog("TRACK_LOOKUP_OK", "INFO", ipHash, `Verified lookup for ${trackingId}`);

  return NextResponse.json({
    found: true,
    application: {
      trackingId: row.tracking_id,
      programId: row.program_id,
      programTitle: program?.title ?? { en: row.program_id, ur: row.program_id },
      organizationName: program?.organizationName ?? { en: "Verified Partner", ur: "تصدیق شدہ ادارہ" },
      officialPortalUrl: program?.officialPortalUrl ?? "",
      helpline: program?.helpline ?? "",
      applicantFirstName: row.applicant_first_name,
      maskedCnic: row.masked_cnic,
      maskedPhone: row.masked_phone,
      province: row.province,
      uploadedCount: filesCount,
      status: row.status,
      submittedAt: row.created_at,
      updatedAt: row.updated_at,
    },
  });
}

export async function DELETE(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const ipHash = hashBlindIndex(ip, "audit");

  const csrf = verifyCsrfRequest(request);
  if (!csrf.ok) {
    return NextResponse.json({ error: "Security token verification failed." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = trackLookupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid credentials for data erasure." }, { status: 400 });
  }

  const { trackingId, cnicLast4 } = parsed.data;
  const row = verifyDualFactorRow(trackingId, cnicLast4);
  if (!row) {
    return NextResponse.json({ error: "Matching application not found." }, { status: 404 });
  }

  try {
    const files = JSON.parse(row.uploaded_files_json) as { storedName?: string }[];
    const uploadDir = getUploadDir();
    for (const f of files) {
      if (
        f.storedName &&
        !f.storedName.includes("..") &&
        !f.storedName.includes("/") &&
        !f.storedName.includes("\\")
      ) {
        const target = path.join(uploadDir, f.storedName);
        if (fs.existsSync(target)) {
          fs.unlinkSync(target);
        }
      }
    }
  } catch {
    // Ignore file cleanup errors
  }

  const now = new Date().toISOString();
  markApplicationErased(trackingId, now);

  writeAuditLog("DATA_ERASURE_COMPLETED", "INFO", ipHash, `Citizen purged personal data for ${trackingId}`);

  return NextResponse.json({
    erased: true,
    trackingId,
    erasedAt: now,
  });
}
