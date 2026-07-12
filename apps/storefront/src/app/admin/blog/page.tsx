"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "@nexora/ui";

interface Post {
  _id: string;
  title: string;
  slug: string;
  isPublished: boolean;
  tags: string[];
  updatedAt: string;
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/cms/admin/posts", { credentials: "include" });
      if (res.ok) {
        setPosts((await res.json()) as Post[]);
      }
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const deletePost = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    await fetch(`/api/v1/cms/admin/posts/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    fetchPosts();
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav className="text-sm text-ink-muted mb-4" aria-label="Breadcrumb">
        <Link href="/admin" className="hover:text-ink">Admin</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Blog</span>
      </nav>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-semibold text-ink">Blog Posts</h1>
        <Button size="sm">New Post</Button>
      </div>

      {loading ? (
        <div className="mt-8 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 bg-bg animate-pulse rounded" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="mt-12 text-center text-ink-muted">No posts yet.</div>
      ) : (
        <div className="mt-8 border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-bg">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-ink-muted">Title</th>
                <th className="text-left p-4 text-sm font-medium text-ink-muted">Tags</th>
                <th className="text-left p-4 text-sm font-medium text-ink-muted">Status</th>
                <th className="text-right p-4 text-sm font-medium text-ink-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post._id} className="border-t border-border">
                  <td className="p-4">
                    <p className="font-medium text-ink">{post.title}</p>
                    <p className="text-sm text-ink-muted">/{post.slug}</p>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1 flex-wrap">
                      {post.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-bg rounded text-xs text-ink-muted">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      post.isPublished ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                    }`}>
                      {post.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => deletePost(post._id)} className="text-sm text-ink-muted hover:text-error">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
