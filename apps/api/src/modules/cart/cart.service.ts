import { Types } from "mongoose";

import { redis } from "../../lib/redis.js";
import { Product } from "../products/models/Product.js";
import { Cart } from "./models/Cart.js";

const GUEST_CART_TTL = 60 * 60 * 24 * 30; // 30 days

interface CartItemInput {
  productId: string;
  variantSku: string;
  quantity: number;
}

interface CartItemResponse {
  _id: string;
  productId: string;
  variantSku: string;
  quantity: number;
  name: string;
  pricePence: number;
  imageUrl: string;
  variantLabel: string;
}

interface CartResponse {
  items: CartItemResponse[];
  totalPence: number;
}

function getGuestCartKey(cartId: string): string {
  return `cart:guest:${cartId}`;
}

interface GuestCartItem {
  _id: string;
  productId: string;
  variantSku: string;
  quantity: number;
  addedAt: string;
}

async function getGuestCart(cartId: string): Promise<GuestCartItem[]> {
  const data = await redis.get(getGuestCartKey(cartId));
  if (!data) return [];
  return JSON.parse(data) as GuestCartItem[];
}

async function saveGuestCart(cartId: string, items: GuestCartItem[]): Promise<void> {
  await redis.setex(getGuestCartKey(cartId), GUEST_CART_TTL, JSON.stringify(items));
}

async function enrichCartItems(items: GuestCartItem[]): Promise<CartItemResponse[]> {
  const enriched = await Promise.all(
    items.map(async (item) => {
      const product = await Product.findById(item.productId).lean();
      if (!product) return null;

      const variant = product.variants.find((v) => v.sku === item.variantSku);
      if (!variant) return null;

      return {
        _id: item._id,
        productId: product._id.toString(),
        variantSku: item.variantSku,
        quantity: item.quantity,
        name: product.name,
        pricePence: product.pricePence + variant.priceModifierPence,
        imageUrl: product.images[0]?.url ?? "",
        variantLabel: variant.label,
      };
    }),
  );

  return enriched.filter((item): item is CartItemResponse => item !== null);
}

export async function getCart(
  userId: string | null,
  cartId: string,
): Promise<CartResponse> {
  let items: GuestCartItem[];

  if (userId) {
    const cart = await Cart.findOne({ userId });
    items = (cart?.items ?? []).map((item) => ({
      _id: item._id?.toString() ?? new Types.ObjectId().toString(),
      productId: item.productId.toString(),
      variantSku: item.variantSku,
      quantity: item.quantity,
      addedAt: item.addedAt.toISOString(),
    }));
  } else {
    items = await getGuestCart(cartId);
  }

  const enrichedItems = await enrichCartItems(items);
  const totalPence = enrichedItems.reduce(
    (sum, item) => sum + item.pricePence * item.quantity,
    0,
  );

  return { items: enrichedItems, totalPence };
}

export async function addItem(
  userId: string | null,
  cartId: string,
  input: CartItemInput,
): Promise<CartResponse> {
  const product = await Product.findById(input.productId);
  if (!product) throw new Error("Product not found");

  const variant = product.variants.find((v) => v.sku === input.variantSku);
  if (!variant) throw new Error("Variant not found");

  if (variant.stock < input.quantity) {
    throw new Error(`Insufficient stock. Only ${variant.stock} available.`);
  }

  if (userId) {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingItem = cart.items.find((i) => i.variantSku === input.variantSku);
    if (existingItem) {
      existingItem.quantity += input.quantity;
    } else {
      cart.items.push({
        productId: new Types.ObjectId(input.productId),
        variantSku: input.variantSku,
        quantity: input.quantity,
        addedAt: new Date(),
      });
    }

    await cart.save();
    return getCart(userId, cartId);
  }

  // Guest cart
  const items = await getGuestCart(cartId);
  const existingItem = items.find((i) => i.variantSku === input.variantSku);

  if (existingItem) {
    existingItem.quantity += input.quantity;
  } else {
    items.push({
      _id: new Types.ObjectId().toString(),
      productId: input.productId,
      variantSku: input.variantSku,
      quantity: input.quantity,
      addedAt: new Date().toISOString(),
    });
  }

  await saveGuestCart(cartId, items);
  return getCart(userId, cartId);
}

export async function updateItemQuantity(
  userId: string | null,
  cartId: string,
  itemId: string,
  quantity: number,
): Promise<CartResponse> {
  if (quantity < 1) throw new Error("Quantity must be at least 1");

  if (userId) {
    const cart = await Cart.findOne({ userId });
    if (!cart) throw new Error("Cart not found");

    const item = cart.items.id(itemId);
    if (!item) throw new Error("Item not found");

    const product = await Product.findById(item.productId);
    if (!product) throw new Error("Product not found");

    const variant = product.variants.find((v) => v.sku === item.variantSku);
    if (!variant) throw new Error("Variant not found");

    if (variant.stock < quantity) {
      throw new Error(`Insufficient stock. Only ${variant.stock} available.`);
    }

    item.quantity = quantity;
    await cart.save();
    return getCart(userId, cartId);
  }

  // Guest cart
  const items = await getGuestCart(cartId);
  const item = items.find((i) => i._id === itemId);
  if (!item) throw new Error("Item not found");

  const product = await Product.findById(item.productId);
  if (!product) throw new Error("Product not found");

  const variant = product.variants.find((v) => v.sku === item.variantSku);
  if (!variant) throw new Error("Variant not found");

  if (variant.stock < quantity) {
    throw new Error(`Insufficient stock. Only ${variant.stock} available.`);
  }

  item.quantity = quantity;
  await saveGuestCart(cartId, items);
  return getCart(userId, cartId);
}

export async function removeItem(
  userId: string | null,
  cartId: string,
  itemId: string,
): Promise<CartResponse> {
  if (userId) {
    const cart = await Cart.findOne({ userId });
    if (!cart) throw new Error("Cart not found");

    cart.items.pull(itemId);
    await cart.save();
    return getCart(userId, cartId);
  }

  // Guest cart
  const items = await getGuestCart(cartId);
  const filtered = items.filter((i) => i._id !== itemId);
  await saveGuestCart(cartId, filtered);
  return getCart(userId, cartId);
}

export async function mergeGuestCartToUser(
  userId: string,
  cartId: string,
): Promise<CartResponse> {
  const guestItems = await getGuestCart(cartId);
  if (guestItems.length === 0) return getCart(userId, cartId);

  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = new Cart({ userId, items: [] });
  }

  for (const guestItem of guestItems) {
    const existingItem = cart.items.find(
      (i) => i.variantSku === guestItem.variantSku,
    );

    if (existingItem) {
      existingItem.quantity += guestItem.quantity;
    } else {
      cart.items.push({
        productId: new Types.ObjectId(guestItem.productId),
        variantSku: guestItem.variantSku,
        quantity: guestItem.quantity,
        addedAt: new Date(guestItem.addedAt),
      });
    }
  }

  await cart.save();
  await redis.del(getGuestCartKey(cartId));

  return getCart(userId, cartId);
}
