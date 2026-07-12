import type { Request, Response } from "express";

import { Post } from "./models/Post.js";

export async function handleGetPostBySlug(req: Request, res: Response): Promise<void> {
  const slug = req.params["slug"];
  if (!slug || Array.isArray(slug)) {
    res.status(400).json({ error: "Slug required" });
    return;
  }

  const post = await Post.findOne({ slug, isPublished: true }).lean();
  if (!post) {
    res.status(404).json({ error: "Post not found" });
    return;
  }

  res.json(post);
}

export async function handleListPosts(req: Request, res: Response): Promise<void> {
  const tag = req.query["tag"] as string | undefined;
  const page = Number(req.query["page"]) || 1;
  const limit = Math.min(Number(req.query["limit"]) || 12, 50);
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = { isPublished: true };
  if (tag) {
    filter["tags"] = tag;
  }

  const [data, total] = await Promise.all([
    Post.find(filter).sort({ publishedAt: -1 }).skip(skip).limit(limit).lean(),
    Post.countDocuments(filter),
  ]);

  res.json({
    data,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

export async function handleAdminListPosts(_req: Request, res: Response): Promise<void> {
  const posts = await Post.find().sort({ updatedAt: -1 }).lean();
  res.json(posts);
}

export async function handleAdminGetPost(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Post ID required" });
    return;
  }

  const post = await Post.findById(id).lean();
  if (!post) {
    res.status(404).json({ error: "Post not found" });
    return;
  }

  res.json(post);
}

export async function handleAdminCreatePost(req: Request, res: Response): Promise<void> {
  const { title, slug, excerpt, content, coverImageUrl, tags, isPublished } = req.body;

  if (!title || !slug || !excerpt || !content || !coverImageUrl) {
    res.status(400).json({ error: "title, slug, excerpt, content, and coverImageUrl are required" });
    return;
  }

  try {
    const post = await Post.create({
      title,
      slug,
      excerpt,
      content,
      coverImageUrl,
      tags: tags ?? [],
      isPublished: isPublished ?? false,
      publishedAt: isPublished ? new Date() : undefined,
    });
    res.status(201).json(post);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create post";
    res.status(400).json({ error: message });
  }
}

export async function handleAdminUpdatePost(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Post ID required" });
    return;
  }

  try {
    const updateData = { ...req.body };
    if (updateData.isPublished && !updateData.publishedAt) {
      updateData.publishedAt = new Date();
    }

    const post = await Post.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json(post);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update post";
    res.status(400).json({ error: message });
  }
}

export async function handleAdminDeletePost(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Post ID required" });
    return;
  }

  const post = await Post.findByIdAndDelete(id);
  if (!post) {
    res.status(404).json({ error: "Post not found" });
    return;
  }

  res.json({ message: "Post deleted" });
}
