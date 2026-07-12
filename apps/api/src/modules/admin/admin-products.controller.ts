import type { Request, Response } from "express";

import { Product } from "../products/models/Product.js";

export async function handleAdminListProducts(req: Request, res: Response): Promise<void> {
  const page = Number(req.query["page"]) || 1;
  const limit = Math.min(Number(req.query["limit"]) || 20, 100);
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Product.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Product.countDocuments(),
  ]);

  res.json({
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

export async function handleAdminGetProduct(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Product ID required" });
    return;
  }

  const product = await Product.findById(id).lean();
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(product);
}

export async function handleAdminCreateProduct(req: Request, res: Response): Promise<void> {
  const { name, slug, categoryId, description, material, dimensions, pricePence, images, variants, leadTimeDays } = req.body;

  if (!name || !slug || !categoryId || !pricePence) {
    res.status(400).json({ error: "name, slug, categoryId, and pricePence are required" });
    return;
  }

  try {
    const product = await Product.create({
      name,
      slug,
      categoryId,
      description,
      material,
      dimensions,
      pricePence,
      images: images ?? [],
      variants: variants ?? [],
      leadTimeDays: leadTimeDays ?? 7,
      isActive: true,
    });
    res.status(201).json(product);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create product";
    res.status(400).json({ error: message });
  }
}

export async function handleAdminUpdateProduct(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Product ID required" });
    return;
  }

  try {
    const product = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json(product);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update product";
    res.status(400).json({ error: message });
  }
}

export async function handleAdminDeleteProduct(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Product ID required" });
    return;
  }

  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json({ message: "Product deleted" });
}

export async function handleAdminGetStats(_req: Request, res: Response): Promise<void> {
  const [totalProducts, activeProducts, totalStock] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ isActive: true }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (Product as any).aggregate([
      { $unwind: "$variants" },
      { $group: { _id: null, total: { $sum: "$variants.stock" } } },
    ]),
  ]);

  const stock = totalStock.length > 0 ? totalStock[0].total : 0;

  res.json({
    totalProducts,
    activeProducts,
    totalStock: stock,
  });
}
