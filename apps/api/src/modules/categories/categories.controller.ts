import type { Request, Response } from "express";

import { Category } from "../products/models/Category.js";

export async function handleGetCategoryBySlug(req: Request, res: Response): Promise<void> {
  const slug = req.params["slug"];

  if (!slug || Array.isArray(slug)) {
    res.status(400).json({ error: "Slug is required" });
    return;
  }

  const category = await Category.findOne({ slug }).lean();

  if (!category) {
    res.status(404).json({ error: "Category not found" });
    return;
  }

  res.json(category);
}

export async function handleListCategories(_req: Request, res: Response): Promise<void> {
  const categories = await Category.find().sort({ name: 1 }).lean();
  res.json(categories);
}
