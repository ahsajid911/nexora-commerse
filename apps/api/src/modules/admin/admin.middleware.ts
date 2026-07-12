import type { Request, Response } from "express";

import { User } from "../auth/models/User.js";

export async function adminMiddleware(
  req: Request,
  res: Response,
  next: () => void,
): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const user = await User.findById(userId).lean();
  if (!user) {
    res.status(401).json({ error: "User not found" });
    return;
  }

  if (user.role !== "admin") {
    res.status(403).json({ error: "Admin access required" });
    return;
  }

  next();
}
