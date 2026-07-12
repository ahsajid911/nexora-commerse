import type { Metadata } from "next";
import Link from "next/link";

import { apiFetch } from "../../lib/api";

interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string;
  tags: string[];
  publishedAt: string;
}

interface PaginatedResponse {
  data: Post[];
  pagination: {
    page: number;
    total: number;
    totalPages: number;
  };
}

export const metadata: Metadata = {
  title: "Blog",
  description: "Design inspiration, furniture care tips, and stories from Nexora.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  let posts: Post[] = [];

  try {
    const result = await apiFetch<PaginatedResponse>("/api/v1/cms/posts?limit=12");
    posts = result.data;
  } catch {
    // API unavailable
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl font-display font-semibold text-ink tracking-tight">
        Blog & Lookbook
      </h1>
      <p className="mt-2 text-ink-muted">
        Design inspiration, furniture care, and stories from Nexora.
      </p>

      {posts.length === 0 ? (
        <div className="mt-12 text-center text-ink-muted">
          No posts published yet. Check back soon.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post._id}
              href={`/blog/${post.slug}`}
              className="group block rounded-lg border border-border bg-surface overflow-hidden hover:border-border-strong transition-colors"
            >
              <div className="aspect-[16/10] bg-bg overflow-hidden">
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <div className="flex gap-2 flex-wrap mb-2">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-bg rounded text-xs text-ink-muted">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-lg font-medium text-ink group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="mt-1 text-sm text-ink-muted line-clamp-2">{post.excerpt}</p>
                <p className="mt-2 text-xs text-ink-muted">
                  {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
