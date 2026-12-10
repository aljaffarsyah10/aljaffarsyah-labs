type RateLimitRecord = {
  timestamps: number[];
};

const DEFAULT_MAX_ENTRIES = 1000;
const rateLimitStore = new Map<string, RateLimitRecord>();

function pruneStaleEntries(now: number, windowMs: number): void {
  for (const [key, entry] of rateLimitStore.entries()) {
    const hasValid = entry.timestamps.some((ts) => now - ts < windowMs);
    if (!hasValid) {
      rateLimitStore.delete(key);
    }
  }
}

/**
 * Basic in-memory sliding window rate limiter with bounded capacity & stale-entry pruning.
 * @param identifier IP or unique client identifier
 * @param limit Maximum allowed requests per window
 * @param windowMs Time window in milliseconds (default: 10 minutes)
 * @param maxEntries Maximum number of tracked identifiers in memory (default: 1000)
 */
export function checkRateLimit(
  identifier: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
  maxEntries = DEFAULT_MAX_ENTRIES
): { allowed: boolean; remaining: number; retryAfterSeconds?: number } {
  const now = Date.now();

  if (rateLimitStore.size >= maxEntries && !rateLimitStore.has(identifier)) {
    pruneStaleEntries(now, windowMs);
    while (rateLimitStore.size >= maxEntries) {
      const oldestKey = rateLimitStore.keys().next().value;
      if (oldestKey === undefined) break;
      rateLimitStore.delete(oldestKey);
    }
  }

  const record = rateLimitStore.get(identifier) || { timestamps: [] };

  // Filter out expired timestamps
  const validTimestamps = record.timestamps.filter((ts) => now - ts < windowMs);

  if (validTimestamps.length >= limit) {
    const oldestTimestamp = validTimestamps[0];
    const retryAfterSeconds = Math.ceil((oldestTimestamp + windowMs - now) / 1000);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  validTimestamps.push(now);
  rateLimitStore.set(identifier, { timestamps: validTimestamps });

  return {
    allowed: true,
    remaining: limit - validTimestamps.length,
  };
}

/**
 * Returns the current number of tracked entries in the rate limit store (used in testing).
 */
export function getRateLimitStoreSize(): number {
  return rateLimitStore.size;
}

/**
 * Reset rate limit store (used in testing).
 */
export function resetRateLimitStore(): void {
  rateLimitStore.clear();
}

