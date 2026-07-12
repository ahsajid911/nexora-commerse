import type { Request, Response } from "express";

import { Page } from "./models/Page.js";

export async function handleGetPageBySlug(req: Request, res: Response): Promise<void> {
  const slug = req.params["slug"];
  if (!slug || Array.isArray(slug)) {
    res.status(400).json({ error: "Slug required" });
    return;
  }

  const page = await Page.findOne({ slug, isPublished: true }).lean();
  if (!page) {
    res.status(404).json({ error: "Page not found" });
    return;
  }

  res.json(page);
}

export async function handleAdminListPages(_req: Request, res: Response): Promise<void> {
  const pages = await Page.find().sort({ updatedAt: -1 }).lean();
  res.json(pages);
}

export async function handleAdminGetPage(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Page ID required" });
    return;
  }

  const page = await Page.findById(id).lean();
  if (!page) {
    res.status(404).json({ error: "Page not found" });
    return;
  }

  res.json(page);
}

export async function handleAdminCreatePage(req: Request, res: Response): Promise<void> {
  const { title, slug, blocks, isPublished } = req.body;

  if (!title || !slug) {
    res.status(400).json({ error: "title and slug are required" });
    return;
  }

  try {
    const page = await Page.create({
      title,
      slug,
      blocks: blocks ?? [],
      isPublished: isPublished ?? false,
      publishedAt: isPublished ? new Date() : undefined,
    });
    res.status(201).json(page);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create page";
    res.status(400).json({ error: message });
  }
}

export async function handleAdminUpdatePage(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Page ID required" });
    return;
  }

  try {
    const updateData = { ...req.body };
    if (updateData.isPublished && !updateData.publishedAt) {
      updateData.publishedAt = new Date();
    }

    const page = await Page.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    if (!page) {
      res.status(404).json({ error: "Page not found" });
      return;
    }
    res.json(page);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update page";
    res.status(400).json({ error: message });
  }
}

export async function handleAdminDeletePage(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Page ID required" });
    return;
  }

  const page = await Page.findByIdAndDelete(id);
  if (!page) {
    res.status(404).json({ error: "Page not found" });
    return;
  }

  res.json({ message: "Page deleted" });
}
