import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

// Direct pure-Node security assertions mirroring Ehsaas security protocols
function encryptAesGcm(plaintext, key) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ct = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1.${iv.toString("base64")}.${tag.toString("base64")}.${ct.toString("base64")}`;
}

function decryptAesGcm(token, key) {
  const [, ivB64, tagB64, ctB64] = token.split(".");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(ivB64, "base64"));
  decipher.setAuthTag(Buffer.from(tagB64, "base64"));
  return Buffer.concat([decipher.update(Buffer.from(ctB64, "base64")), decipher.final()]).toString("utf8");
}

function scanMagicBytes(bytes, name = "") {
  if (bytes.byteLength < 16 || bytes.byteLength > 5 * 1024 * 1024) return { valid: false };
  if (/\.(svg|html|htm|exe|js|php)$/i.test(name)) return { valid: false };
  if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d) {
    const txt = Buffer.from(bytes).toString("latin1");
    if (/\/JavaScript\b|\/JS\b|\/Launch\b/i.test(txt)) return { valid: false };
    return { valid: true, type: "pdf" };
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { valid: true, type: "jpg" };
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return { valid: true, type: "png" };
  return { valid: false };
}

test("AES-256-GCM encrypts CNIC with unique IVs and rejects tampered ciphertexts", () => {
  const key = crypto.randomBytes(32);
  const cnic = "35202-1234567-1";
  const c1 = encryptAesGcm(cnic, key);
  const c2 = encryptAesGcm(cnic, key);

  assert.notEqual(c1, c2, "Same plaintext must produce different ciphertexts via random IV");
  assert.equal(decryptAesGcm(c1, key), cnic);

  // Tamper ciphertext byte
  const parts = c1.split(".");
  const tamperedBuf = Buffer.from(parts[3], "base64");
  tamperedBuf[0] ^= 0xff;
  parts[3] = tamperedBuf.toString("base64");
  assert.throws(() => decryptAesGcm(parts.join("."), key), "Tampered ciphertext must fail GCM auth");
});

test("Magic-byte scanner accepts genuine PDF/JPEG/PNG and rejects disguised scripts or executables", () => {
  const validPdf = Buffer.from("%PDF-1.7\n1 0 obj << /Type /Catalog >> endobj\n");
  assert.equal(scanMagicBytes(validPdf, "challan.pdf").valid, true);

  const maliciousPdf = Buffer.from("%PDF-1.7\n1 0 obj << /JavaScript (app.alert(1)) >> endobj\n");
  assert.equal(scanMagicBytes(maliciousPdf, "evil.pdf").valid, false);

  const fakeJpgScript = Buffer.from("<script>alert('xss')</script> padding bytes");
  assert.equal(scanMagicBytes(fakeJpgScript, "cnic.jpg").valid, false);

  const validPng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 73, 72, 68, 82]);
  assert.equal(scanMagicBytes(validPng, "receipt.png").valid, true);

  const svgAttack = Buffer.from("<svg onload=alert(1)>................</svg>");
  assert.equal(scanMagicBytes(svgAttack, "photo.svg").valid, false);
});

test("CNIC & Phone regex validation enforces Pakistani citizen format strictly", () => {
  const cnicRegex = /^\d{5}-\d{7}-\d$/;
  const phoneRegex = /^(?:\+92|0)3\d{9}$/;

  assert.equal(cnicRegex.test("35202-1234567-1"), true);
  assert.equal(cnicRegex.test("3520212345671"), false);
  assert.equal(cnicRegex.test("35202-1234567-X"), false);

  assert.equal(phoneRegex.test("03001234567"), true);
  assert.equal(phoneRegex.test("+923001234567"), true);
  assert.equal(phoneRegex.test("02135205212"), false);
});
