import type { Request, Response, NextFunction } from "express";

interface Metrics {
  requestCount: number;
  errorCount: number;
  responseTimes: number[];
  startTime: Date;
}

const metrics: Metrics = {
  requestCount: 0,
  errorCount: 0,
  responseTimes: [],
  startTime: new Date(),
};

export function metricsMiddleware(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    metrics.requestCount++;
    metrics.responseTimes.push(duration);

    // Keep only last 1000 response times
    if (metrics.responseTimes.length > 1000) {
      metrics.responseTimes.shift();
    }

    if (res.statusCode >= 500) {
      metrics.errorCount++;
    }
  });

  next();
}

export function getMetrics() {
  const responseTimes = [...metrics.responseTimes].sort((a, b) => a - b);
  const uptime = Math.floor((Date.now() - metrics.startTime.getTime()) / 1000);

  return {
    uptime,
    requestCount: metrics.requestCount,
    errorCount: metrics.errorCount,
    errorRate: metrics.requestCount > 0
      ? ((metrics.errorCount / metrics.requestCount) * 100).toFixed(2) + "%"
      : "0%",
    avgResponseTime: responseTimes.length > 0
      ? Math.round(responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length)
      : 0,
    p95ResponseTime: responseTimes.length > 0
      ? responseTimes[Math.floor(responseTimes.length * 0.95)]
      : 0,
    p99ResponseTime: responseTimes.length > 0
      ? responseTimes[Math.floor(responseTimes.length * 0.99)]
      : 0,
  };
}
