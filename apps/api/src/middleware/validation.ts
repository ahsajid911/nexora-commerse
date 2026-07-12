import type { Request, Response, NextFunction } from "express";

export function sanitizeInput(req: Request, _res: Response, next: NextFunction): void {
  if (req.body && typeof req.body === "object") {
    sanitizeObject(req.body);
  }
  next();
}

function sanitizeObject(obj: Record<string, unknown>): void {
  for (const key of Object.keys(obj)) {
    const value = obj[key];

    if (typeof value === "string") {
      // Remove potential XSS
      obj[key] = value
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#x27;");
    } else if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      sanitizeObject(value as Record<string, unknown>);
    }
  }
}

export function validateContentLength(maxSize: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const contentLength = Number(req.headers["content-length"] ?? 0);

    if (contentLength > maxSize) {
      res.status(413).json({
        error: `Request body too large. Maximum size is ${maxSize} bytes.`,
      });
      return;
    }

    next();
  };
}

export const MAX_BODY_SIZE = 1024 * 1024; // 1MB
