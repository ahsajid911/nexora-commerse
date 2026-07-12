import type { Request, Response } from "express";

import { ProductListQuerySchema } from "@nexora/types";

import { getProductBySlug, listProducts } from "./products.service.js";

export async function handleListProducts(req: Request, res: Response): Promise<void> {
  const parsed = ProductListQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    res.status(400).json({
      error: "Invalid query parameters",
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const result = await listProducts(parsed.data);
  res.json(result);
}

export async function handleGetProduct(req: Request, res: Response): Promise<void> {
  const slug = req.params["slug"];

  if (!slug || Array.isArray(slug)) {
    res.status(400).json({ error: "Slug is required" });
    return;
  }

  const product = await getProductBySlug(slug);

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(product);
}
