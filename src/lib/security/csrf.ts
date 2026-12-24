import crypto from "node:crypto";
import type { NextRequest } from "next/server";
import { getCsrfSecret } from "./crypto";

export const CSRF_COOKIE_NAME = "ehsaas_csrf_token";
export const CSRF_HEADER_NAME = "x-ehsaas-csrf";

export function createSignedCsrfToken(): string {
  const nonce = crypto.randomBytes(24).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getCsrfSecret())
    .update(nonce)
    .digest("base64url");
  return `${nonce}.${sig}`;
}

export function verifySignedCsrfToken(token: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [nonce, providedSig] = parts;
  if (!nonce || !providedSig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getCsrfSecret())
    .update(nonce)
    .digest("base64url");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Double-submit signed CSRF + Origin/Host verification.
 */
export function verifyCsrfRequest(request: NextRequest): { ok: boolean; reason?: string } {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return { ok: false, reason: "Origin mismatch" };
      }
    } catch {
      return { ok: false, reason: "Invalid origin header" };
    }
  }

  const cookieToken = request.cookies.get(CSRF_COOKIE_NAME)?.value;
  const headerToken = request.headers.get(CSRF_HEADER_NAME);

  if (!cookieToken || !headerToken) {
    return { ok: false, reason: "Missing CSRF token" };
  }

  const cookieBuf = Buffer.from(cookieToken, "utf8");
  const headerBuf = Buffer.from(headerToken, "utf8");

  if (cookieBuf.length !== headerBuf.length || !crypto.timingSafeEqual(cookieBuf, headerBuf)) {
    return { ok: false, reason: "CSRF token mismatch" };
  }

  if (!verifySignedCsrfToken(headerToken)) {
    return { ok: false, reason: "Invalid CSRF signature" };
  }

  return { ok: true };
}
