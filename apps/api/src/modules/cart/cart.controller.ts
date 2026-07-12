import type { Request, Response } from "express";

import {
  addItem,
  getCart,
  removeItem,
  updateItemQuantity,
} from "./cart.service.js";

function getCartId(req: Request): string {
  return (req.cookies as Record<string, string>)["cartId"] ?? "";
}

function getUserId(req: Request): string | null {
  return (req as unknown as { userId?: string }).userId ?? null;
}

function getItemId(req: Request): string | null {
  const val = req.params["itemId"];
  if (!val || Array.isArray(val)) return null;
  return val;
}

export async function handleGetCart(req: Request, res: Response): Promise<void> {
  const userId = getUserId(req);
  const cartId = getCartId(req);

  const cart = await getCart(userId, cartId);
  res.json(cart);
}

export async function handleAddItem(req: Request, res: Response): Promise<void> {
  const userId = getUserId(req);
  const cartId = getCartId(req);
  const { productId, variantSku, quantity } = req.body;

  if (!productId || !variantSku || !quantity) {
    res.status(400).json({ error: "productId, variantSku, and quantity are required" });
    return;
  }

  try {
    const cart = await addItem(userId, cartId, { productId, variantSku, quantity });
    res.json(cart);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to add item";
    res.status(400).json({ error: message });
  }
}

export async function handleUpdateItem(req: Request, res: Response): Promise<void> {
  const userId = getUserId(req);
  const cartId = getCartId(req);
  const itemId = getItemId(req);
  const { quantity } = req.body;

  if (!itemId) {
    res.status(400).json({ error: "itemId is required" });
    return;
  }

  if (typeof quantity !== "number" || quantity < 1) {
    res.status(400).json({ error: "quantity must be a positive number" });
    return;
  }

  try {
    const cart = await updateItemQuantity(userId, cartId, itemId, quantity);
    res.json(cart);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update item";
    res.status(400).json({ error: message });
  }
}

export async function handleRemoveItem(req: Request, res: Response): Promise<void> {
  const userId = getUserId(req);
  const cartId = getCartId(req);
  const itemId = getItemId(req);

  if (!itemId) {
    res.status(400).json({ error: "itemId is required" });
    return;
  }

  try {
    const cart = await removeItem(userId, cartId, itemId);
    res.json(cart);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to remove item";
    res.status(400).json({ error: message });
  }
}
