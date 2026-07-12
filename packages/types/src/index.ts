import { z } from "zod";

// ── Category ──────────────────────────────────────────────

export const CategorySchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(100).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  description: z.string().max(500).optional(),
  parentCategoryId: z.string().nullable().optional(),
});

export type CategoryInput = z.infer<typeof CategorySchema>;

// ── Product Variant ───────────────────────────────────────

export const ProductVariantSchema = z.object({
  sku: z.string().min(1).max(50),
  label: z.string().min(1).max(100),
  priceModifierPence: z.number().int().min(0).default(0),
  stock: z.number().int().min(0).default(0),
});

// ── Product Image ─────────────────────────────────────────

export const ProductImageSchema = z.object({
  url: z.string().url(),
  alt: z.string().min(1).max(200),
});

// ── Product Dimensions ────────────────────────────────────

export const ProductDimensionsSchema = z.object({
  widthCm: z.number().positive(),
  heightCm: z.number().positive(),
  depthCm: z.number().positive(),
});

// ── Product ───────────────────────────────────────────────

export const ProductSchema = z.object({
  name: z.string().min(1).max(200),
  slug: z.string().min(1).max(200).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  categoryId: z.string(),
  description: z.string().max(2000).optional(),
  material: z.string().max(100).optional(),
  dimensions: ProductDimensionsSchema.optional(),
  pricePence: z.number().int().positive(),
  images: z.array(ProductImageSchema).default([]),
  variants: z.array(ProductVariantSchema).default([]),
  leadTimeDays: z.number().int().min(0).default(7),
  isActive: z.boolean().default(true),
});

export type ProductInput = z.infer<typeof ProductSchema>;

// ── Query Params ──────────────────────────────────────────

export const ProductListQuerySchema = z.object({
  category: z.string().optional(),
  material: z.string().optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  room: z.string().optional(),
  sortBy: z.enum(["price", "newest"]).default("newest"),
  order: z.enum(["asc", "desc"]).default("desc"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(60).default(24),
});

export type ProductListQuery = z.infer<typeof ProductListQuerySchema>;

// ── API Response ──────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
