import { hashBlindIndex } from "./crypto";

interface WindowEntry {
  timestamps: number[];
}

const buckets = new Map<string, WindowEntry>();
let lastPrune = Date.now();

function pruneOldEntries(now: number, maxWindowMs: number) {
  if (now - lastPrune < 60_000) return;
  lastPrune = now;
  for (const [key, entry] of buckets.entries()) {
    entry.timestamps = entry.timestamps.filter((ts) => now - ts < maxWindowMs);
    if (entry.timestamps.length === 0) {
      buckets.delete(key);
    }
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return headers.get("x-real-ip") || "127.0.0.1";
}

/**
 * Sliding-window rate limiter keyed by hashed IP so raw client IPs are never held in plain strings.
 */
export function checkRateLimit(
  bucket: string,
  clientIp: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneOldEntries(now, Math.max(windowMs, 3_600_000));

  const key = `${bucket}:${hashBlindIndex(clientIp, "ratelimit").slice(0, 24)}`;
  const entry = buckets.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < windowMs);

  if (entry.timestamps.length >= limit) {
    const oldest = entry.timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    buckets.set(key, entry);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec,
    };
  }

  entry.timestamps.push(now);
  buckets.set(key, entry);
  return {
    allowed: true,
    remaining: Math.max(0, limit - entry.timestamps.length),
    retryAfterSec: 0,
  };
}
