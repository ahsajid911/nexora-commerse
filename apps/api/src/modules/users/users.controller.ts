import type { Request, Response } from "express";

import { User } from "../auth/models/User.js";

export async function handleGetAddresses(req: Request, res: Response): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const user = await User.findById(userId).lean();
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(user.addresses);
}

export async function handleAddAddress(req: Request, res: Response): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const user = await User.findById(userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const { label, name, line1, line2, city, postcode, country } = req.body;

  if (!label || !name || !line1 || !city || !postcode) {
    res.status(400).json({ error: "Missing required address fields" });
    return;
  }

  user.addresses.push({
    label,
    name,
    line1,
    line2,
    city,
    postcode,
    country: country ?? "GB",
    isDefault: user.addresses.length === 0,
  });

  await user.save();
  res.json(user.addresses);
}

export async function handleDeleteAddress(req: Request, res: Response): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;
  const addressId = req.params["addressId"];

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  if (!addressId || Array.isArray(addressId)) {
    res.status(400).json({ error: "Address ID required" });
    return;
  }

  const user = await User.findById(userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  user.addresses.pull(addressId);
  await user.save();
  res.json(user.addresses);
}

export async function handleGetWishlist(req: Request, res: Response): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const user = await User.findById(userId).populate("wishlist").lean();
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(user.wishlist);
}

export async function handleAddToWishlist(req: Request, res: Response): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;
  const { productId } = req.body;

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  if (!productId) {
    res.status(400).json({ error: "Product ID required" });
    return;
  }

  const user = await User.findById(userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  if (!user.wishlist.includes(productId)) {
    user.wishlist.push(productId);
    await user.save();
  }

  res.json({ message: "Added to wishlist" });
}

export async function handleRemoveFromWishlist(req: Request, res: Response): Promise<void> {
  const userId = (req as unknown as { userId?: string }).userId;
  const productId = req.params["productId"];

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  if (!productId || Array.isArray(productId)) {
    res.status(400).json({ error: "Product ID required" });
    return;
  }

  const user = await User.findById(userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
  await user.save();
  res.json({ message: "Removed from wishlist" });
}
