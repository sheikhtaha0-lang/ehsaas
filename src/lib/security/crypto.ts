import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

interface KeyBundle {
  encryptionKey: Buffer;
  hmacSecret: Buffer;
  csrfSecret: Buffer;
}

let cachedKeys: KeyBundle | null = null;

export function getWritableDataDir(): string {
  const base =
    process.env.VERCEL === "1" || process.env.VERCEL === "true"
      ? path.join(os.tmpdir(), "ehsaas-data")
      : path.join(process.cwd(), "data");
  if (!fs.existsSync(base)) {
    fs.mkdirSync(base, { recursive: true });
  }
  return base;
}

function loadOrCreateKeys(): KeyBundle {
  if (cachedKeys) return cachedKeys;

  const envEnc = process.env.EHSAAS_MASTER_KEY;
  const envHmac = process.env.EHSAAS_HMAC_SECRET;
  const envCsrf = process.env.EHSAAS_CSRF_SECRET;

  if (envEnc && envHmac && envCsrf) {
    cachedKeys = {
      encryptionKey: crypto.createHash("sha256").update(envEnc).digest(),
      hmacSecret: crypto.createHash("sha256").update(envHmac).digest(),
      csrfSecret: crypto.createHash("sha256").update(envCsrf).digest(),
    };
    return cachedKeys;
  }

  const keyFile = path.join(getWritableDataDir(), ".ehsaas_keys.json");
  if (fs.existsSync(keyFile)) {
    const raw = JSON.parse(fs.readFileSync(keyFile, "utf8")) as {
      enc: string;
      hmac: string;
      csrf: string;
    };
    cachedKeys = {
      encryptionKey: Buffer.from(raw.enc, "base64"),
      hmacSecret: Buffer.from(raw.hmac, "base64"),
      csrfSecret: Buffer.from(raw.csrf, "base64"),
    };
    return cachedKeys;
  }

  const enc = crypto.randomBytes(32);
  const hmac = crypto.randomBytes(32);
  const csrf = crypto.randomBytes(32);

  try {
    fs.writeFileSync(
      keyFile,
      JSON.stringify(
        {
          enc: enc.toString("base64"),
          hmac: hmac.toString("base64"),
          csrf: csrf.toString("base64"),
        },
        null,
        2
      ),
      { encoding: "utf8", mode: 0o600 }
    );
  } catch {
    // Ephemeral fallback if filesystem is constrained
  }

  cachedKeys = {
    encryptionKey: enc,
    hmacSecret: hmac,
    csrfSecret: csrf,
  };
  return cachedKeys;
}

/**
 * Encrypts sensitive citizen PII using AES-256-GCM with a unique 96-bit IV
 * and 128-bit authentication tag.
 */
export function encryptField(plaintext: string): string {
  const { encryptionKey } = loadOrCreateKeys();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", encryptionKey, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `v1.${iv.toString("base64")}.${authTag.toString("base64")}.${encrypted.toString("base64")}`;
}

/**
 * Decrypts an AES-256-GCM field and verifies integrity via authentication tag.
 */
export function decryptField(token: string): string {
  const parts = token.split(".");
  if (parts.length !== 4 || parts[0] !== "v1") {
    throw new Error("Invalid ciphertext envelope");
  }
  const { encryptionKey } = loadOrCreateKeys();
  const iv = Buffer.from(parts[1], "base64");
  const authTag = Buffer.from(parts[2], "base64");
  const ciphertext = Buffer.from(parts[3], "base64");

  const decipher = crypto.createDecipheriv("aes-256-gcm", encryptionKey, iv);
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return decrypted.toString("utf8");
}

/**
 * Generates a keyed HMAC-SHA256 blind index so CNICs and verification codes
 * can be matched without storing plaintext identifiers in queryable columns.
 */
export function hashBlindIndex(value: string, namespace = "default"): string {
  const { hmacSecret } = loadOrCreateKeys();
  return crypto
    .createHmac("sha256", hmacSecret)
    .update(`${namespace}:${value.trim().toLowerCase()}`)
    .digest("hex");
}

export function getCsrfSecret(): Buffer {
  return loadOrCreateKeys().csrfSecret;
}

/**
 * Generates a cryptographically random, non-enumerable Tracking ID
 * (e.g., EHS-2026-K9M4-X7Q2) using unambiguous characters.
 */
const SAFE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateTrackingId(): string {
  const bytes = crypto.randomBytes(8);
  let chars = "";
  for (let i = 0; i < 8; i++) {
    chars += SAFE_ALPHABET[bytes[i] % SAFE_ALPHABET.length];
  }
  const year = new Date().getFullYear();
  return `EHS-${year}-${chars.slice(0, 4)}-${chars.slice(4, 8)}`;
}

/**
 * Masks Pakistani CNIC (35202-1234567-1 -> 35202-*******-1) for safe UI & audit logs.
 */
export function maskCnic(cnic: string): string {
  const digits = cnic.replace(/\D/g, "");
  if (digits.length !== 13) return "*****-*******-*";
  return `${digits.slice(0, 5)}-*******-${digits.slice(12)}`;
}

/**
 * Masks Pakistani mobile numbers (+923001234567 / 03001234567 -> 0300-*****67).
 */
export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) return "****-*****";
  const local = digits.startsWith("92") ? `0${digits.slice(2)}` : digits;
  return `${local.slice(0, 4)}-*****${local.slice(-2)}`;
}

export function extractCnicLast4(cnic: string): string {
  return cnic.replace(/\D/g, "").slice(-4);
}
