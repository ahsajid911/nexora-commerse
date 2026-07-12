import type { PaginatedResponse, ProductListQuery } from "@nexora/types";

import { redis } from "../../lib/redis.js";
import { Product } from "./models/Product.js";

type ProductDoc = Awaited<ReturnType<typeof Product.findOne>> extends infer R | null
  ? NonNullable<R>
  : never;

function buildCacheKey(query: ProductListQuery): string {
  return `products:${JSON.stringify(query)}`;
}

export async function listProducts(
  query: ProductListQuery,
): Promise<PaginatedResponse<unknown>> {
  const cacheKey = buildCacheKey(query);
  const cached = await redis.get(cacheKey);
  if (cached) {
    return JSON.parse(cached) as PaginatedResponse<unknown>;
  }

  const { category, material, minPrice, maxPrice, room, sortBy, order, page, limit } = query;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filter: any = { isActive: true };

  if (category) {
    filter.categoryId = category;
  }
  if (material) {
    filter.material = { $regex: material, $options: "i" };
  }
  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.pricePence = {};
    if (minPrice !== undefined) filter.pricePence.$gte = minPrice;
    if (maxPrice !== undefined) filter.pricePence.$lte = maxPrice;
  }
  if (room) {
    filter["variants.label"] = { $regex: room, $options: "i" };
  }

  const sort: Record<string, 1 | -1> =
    sortBy === "price"
      ? { pricePence: order === "asc" ? 1 : -1 }
      : { createdAt: order === "asc" ? 1 : -1 };

  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Product.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Product.countDocuments(filter),
  ]);

  const result: PaginatedResponse<unknown> = {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };

  await redis.setex(cacheKey, 60, JSON.stringify(result));

  return result;
}

export async function getProductBySlug(slug: string): Promise<ProductDoc | null> {
  return Product.findOne({ slug, isActive: true }).lean();
}

export async function invalidateProductCache(): Promise<void> {
  const keys = await redis.keys("products:*");
  if (keys.length > 0) {
    await redis.del(...keys);
  }
}
