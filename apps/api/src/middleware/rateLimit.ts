import type { Request, Response, NextFunction } from "express";

import { redis } from "../lib/redis.js";

interface RateLimitOptions {
  windowSeconds: number;
  maxRequests: number;
}

export function rateLimit(options: RateLimitOptions) {
  const { windowSeconds, maxRequests } = options;

  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const ip = req.ip ?? req.socket.remoteAddress ?? "unknown";
    const key = `ratelimit:${req.path}:${ip}`;

    try {
      const current = await redis.incr(key);

      if (current === 1) {
        await redis.expire(key, windowSeconds);
      }

      const ttl = await redis.ttl(key);

      res.setHeader("X-RateLimit-Limit", String(maxRequests));
      res.setHeader("X-RateLimit-Remaining", String(Math.max(0, maxRequests - current)));
      res.setHeader("X-RateLimit-Reset", String(ttl));

      if (current > maxRequests) {
        res.status(429).json({
          error: "Too many requests",
          retryAfter: ttl,
        });
        return;
      }

      next();
    } catch {
      // If Redis is down, allow the request through
      next();
    }
  };
}

export const apiRateLimit = rateLimit({ windowSeconds: 60, maxRequests: 100 });
export const authRateLimit = rateLimit({ windowSeconds: 60, maxRequests: 10 });
export const chatRateLimit = rateLimit({ windowSeconds: 60, maxRequests: 20 });
