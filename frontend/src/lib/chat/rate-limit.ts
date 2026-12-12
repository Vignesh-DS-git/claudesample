/**
 * Minimal fixed-window rate limiter kept in memory.
 *
 * Good enough for a prototype on a single server. Limits are per server
 * instance, so a multi-instance or serverless deployment needs a shared store
 * (for example Redis) instead.
 */
export interface RateLimiter {
  /** Records a request for `key`; returns false when the key is over its limit. */
  allow(key: string, now?: number): boolean;
}

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }): RateLimiter {
  const windows = new Map<string, { start: number; count: number }>();

  return {
    allow(key, now = Date.now()) {
      // Drop expired windows so the map cannot grow without bound.
      for (const [k, w] of windows) {
        if (now - w.start >= windowMs) windows.delete(k);
      }
      const w = windows.get(key);
      if (!w) {
        windows.set(key, { start: now, count: 1 });
        return true;
      }
      w.count += 1;
      return w.count <= limit;
    },
  };
}

/** Best-effort client IP from proxy headers; all unknown clients share one bucket. */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}
