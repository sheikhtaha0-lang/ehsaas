import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyCsrfRequest } from "@/lib/security/csrf";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";
import { ngoRegisterSchema } from "@/lib/security/validation";
import { encryptField, generateTrackingId, hashBlindIndex } from "@/lib/security/crypto";
import { insertNgoRegistration, writeAuditLog } from "@/lib/db/sqlite";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const ipHash = hashBlindIndex(ip, "audit");

  const rate = checkRateLimit("ngo-register", ip, 5, 60 * 60 * 1000);
  if (!rate.allowed) {
    writeAuditLog("NGO_REGISTER_RATE_LIMITED", "BLOCK", ipHash, "Exceeded NGO registration hourly limit");
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const csrf = verifyCsrfRequest(request);
  if (!csrf.ok) {
    writeAuditLog("NGO_REGISTER_CSRF_FAILED", "BLOCK", ipHash, csrf.reason || "CSRF failure");
    return NextResponse.json({ error: "Security token verification failed. Refresh and retry." }, { status: 403 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = ngoRegisterSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const referenceId = generateTrackingId().replace("EHS-", "NGO-");
  const now = new Date().toISOString();

  insertNgoRegistration({
    reference_id: referenceId,
    organization_name: data.organizationName,
    registration_authority: data.registrationAuthority,
    registration_number: data.registrationNumber,
    official_website: data.officialWebsite,
    helpline: data.helpline,
    head_office_city: data.headOfficeCity,
    encrypted_contact: encryptField(data.contactEmail),
    categories_json: JSON.stringify(data.reliefCategories),
    summary: data.summary,
    status: "PENDING_PCP_VERIFICATION",
    created_at: now,
  });

  writeAuditLog("NGO_REGISTER_SUBMITTED", "INFO", ipHash, `Submitted ${referenceId} (${data.registrationAuthority})`);

  return NextResponse.json(
    {
      success: true,
      referenceId,
      status: "PENDING_PCP_VERIFICATION",
      submittedAt: now,
    },
    { status: 201 }
  );
}
