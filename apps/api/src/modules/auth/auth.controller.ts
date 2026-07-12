import type { Request, Response } from "express";

import {
  getUserById,
  login,
  refreshAccessToken,
  register,
  verifyAccessToken,
} from "./auth.service.js";

export async function handleRegister(req: Request, res: Response): Promise<void> {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    res.status(400).json({ error: "Email, password, and name are required" });
    return;
  }

  if (password.length < 8) {
    res.status(400).json({ error: "Password must be at least 8 characters" });
    return;
  }

  try {
    const { user, tokens } = await register(email, password, name);
    setRefreshCookie(res, tokens.refreshToken);
    res.status(201).json({ user, accessToken: tokens.accessToken });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Registration failed";
    res.status(400).json({ error: message });
  }
}

export async function handleLogin(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  try {
    const { user, tokens } = await login(email, password);
    setRefreshCookie(res, tokens.refreshToken);
    res.json({ user, accessToken: tokens.accessToken });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    res.status(401).json({ error: message });
  }
}

export async function handleRefreshToken(req: Request, res: Response): Promise<void> {
  const refreshToken = (req.cookies as Record<string, string>)["refreshToken"];

  if (!refreshToken) {
    res.status(401).json({ error: "Refresh token required" });
    return;
  }

  try {
    const tokens = await refreshAccessToken(refreshToken);
    setRefreshCookie(res, tokens.refreshToken);
    res.json({ accessToken: tokens.accessToken });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Token refresh failed";
    res.status(401).json({ error: message });
  }
}

export async function handleLogout(_req: Request, res: Response): Promise<void> {
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out" });
}

export async function handleGetMe(req: Request, res: Response): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const user = await getUserById(userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(user);
}

export function authMiddleware(req: Request, _res: Response, next: () => void): void {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (token) {
    const payload = verifyAccessToken(token);
    if (payload) {
      (req as unknown as { userId: string }).userId = payload.userId;
    }
  }

  next();
}

function setRefreshCookie(res: Response, token: string): void {
  res.cookie("refreshToken", token, {
    httpOnly: true,
    secure: process.env["NODE_ENV"] === "production",
    sameSite: "lax",
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    path: "/",
  });
}
