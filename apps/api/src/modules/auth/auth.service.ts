import jwt from "jsonwebtoken";

import { User, type IUser } from "./models/User.js";

const ACCESS_TOKEN_SECRET = process.env["JWT_ACCESS_SECRET"] ?? "access-secret";
const REFRESH_TOKEN_SECRET = process.env["JWT_REFRESH_SECRET"] ?? "refresh-secret";
const ACCESS_TOKEN_EXPIRY = "15m";
const REFRESH_TOKEN_EXPIRY = "30d";

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

interface UserResponse {
  _id: string;
  email: string;
  name: string;
  role: string;
}

function toUserResponse(user: IUser): UserResponse {
  return {
    _id: user._id.toString(),
    email: user.email,
    name: user.name,
    role: user.role,
  };
}

export async function register(
  email: string,
  password: string,
  name: string,
): Promise<{ user: UserResponse; tokens: TokenPair }> {
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new Error("Email already registered");
  }

  const user = new User({ email: email.toLowerCase(), password, name });
  await user.save();

  const tokens = generateTokens(user._id.toString());
  return { user: toUserResponse(user), tokens };
}

export async function login(
  email: string,
  password: string,
): Promise<{ user: UserResponse; tokens: TokenPair }> {
  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const tokens = generateTokens(user._id.toString());
  return { user: toUserResponse(user), tokens };
}

export async function refreshAccessToken(
  refreshToken: string,
): Promise<TokenPair> {
  try {
    const payload = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET) as { userId: string };

    const user = await User.findById(payload.userId);
    if (!user) {
      throw new Error("User not found");
    }

    return generateTokens(user._id.toString());
  } catch {
    throw new Error("Invalid refresh token");
  }
}

export async function getUserById(userId: string): Promise<UserResponse | null> {
  const user = await User.findById(userId);
  if (!user) return null;
  return toUserResponse(user);
}

function generateTokens(userId: string): TokenPair {
  const accessToken = jwt.sign({ userId }, ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPIRY,
  });

  const refreshToken = jwt.sign({ userId }, REFRESH_TOKEN_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRY,
  });

  return { accessToken, refreshToken };
}

export function verifyAccessToken(token: string): { userId: string } | null {
  try {
    return jwt.verify(token, ACCESS_TOKEN_SECRET) as { userId: string };
  } catch {
    return null;
  }
}
