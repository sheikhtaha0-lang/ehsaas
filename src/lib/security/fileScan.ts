import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { getWritableDataDir } from "./crypto";

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
export const MIN_UPLOAD_BYTES = 16;

export interface ScannedFileResult {
  valid: boolean;
  detectedType?: "pdf" | "jpg" | "png";
  error?: string;
}

export function getUploadDir(): string {
  const uploadDir = path.join(getWritableDataDir(), "uploads");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  return uploadDir;
}

/**
 * Inspects true binary Magic Bytes instead of trusting user-supplied MIME or extension.
 * Rejects renamed executables, SVG scripts, HTML polyglots, and PDF active JS streams.
 */
export function scanFileMagicBytes(bytes: Uint8Array, originalName = ""): ScannedFileResult {
  if (bytes.byteLength < MIN_UPLOAD_BYTES) {
    return { valid: false, error: "File is too small or empty." };
  }
  if (bytes.byteLength > MAX_UPLOAD_BYTES) {
    return { valid: false, error: "File exceeds the 5 MB security limit." };
  }

  const lowerName = originalName.toLowerCase();
  if (
    lowerName.endsWith(".svg") ||
    lowerName.endsWith(".html") ||
    lowerName.endsWith(".htm") ||
    lowerName.endsWith(".exe") ||
    lowerName.endsWith(".js") ||
    lowerName.endsWith(".php")
  ) {
    return { valid: false, error: "Unsupported or unsafe file extension." };
  }

  // Check PDF: %PDF- (25 50 44 46 2D)
  const isPdf =
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d;

  if (isPdf) {
    const sampleText = Buffer.from(bytes.subarray(0, Math.min(bytes.byteLength, 65536))).toString(
      "latin1"
    );
    if (/\/JavaScript\b|\/JS\b|\/Launch\b|\/OpenAction\s*<<[^>]*\/JS/i.test(sampleText)) {
      return { valid: false, error: "PDF rejected: active embedded scripts are not permitted." };
    }
    return { valid: true, detectedType: "pdf" };
  }

  // Check JPEG: FF D8 FF
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (isJpeg) {
    return { valid: true, detectedType: "jpg" };
  }

  // Check PNG: 89 50 4E 47 0D 0A 1A 0A
  const isPng =
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a;
  if (isPng) {
    return { valid: true, detectedType: "png" };
  }

  return {
    valid: false,
    error: "Invalid file signature. Only authentic PDF, JPG, or PNG documents are accepted.",
  };
}

export function sanitizeDisplayFilename(name: string): string {
  const base = path.basename(name || "document");
  return base.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
}

/**
 * Persists a magic-byte-verified upload outside public/ with a non-guessable UUID name.
 */
export function saveVerifiedUpload(
  bytes: Uint8Array,
  detectedType: "pdf" | "jpg" | "png",
  originalName: string
): { storedName: string; safeLabel: string; sizeBytes: number; sha256: string } {
  const uploadDir = getUploadDir();
  const storedName = `${crypto.randomUUID()}.${detectedType}`;
  const fullPath = path.join(uploadDir, storedName);
  fs.writeFileSync(fullPath, bytes);
  const sha256 = crypto.createHash("sha256").update(bytes).digest("hex");
  return {
    storedName,
    safeLabel: sanitizeDisplayFilename(originalName),
    sizeBytes: bytes.byteLength,
    sha256,
  };
}
