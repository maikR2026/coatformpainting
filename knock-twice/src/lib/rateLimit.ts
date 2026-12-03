/**
 * Small in-memory sliding-window rate limiter.
 * On serverless hosts each instance has its own memory, so this is a first line
 * of defence, not a guarantee. For stronger limits, use the host's firewall /
 * rate-limiting rules (see README).
 */
type Bucket = number[];
const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): { ok: boolean; retryAfter: number } {
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - hits[0])) / 1000) };
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) {
    // Opportunistic cleanup to bound memory.
    for (const [k, v] of buckets) if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
  }
  return { ok: true, retryAfter: 0 };
}

export const _resetRateLimits = () => buckets.clear();
