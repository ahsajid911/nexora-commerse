import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { apiFetch } from "../../../lib/api";

interface Post {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  tags: string[];
  publishedAt: string;
}

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await apiFetch<Post>(`/api/v1/cms/posts/${slug}`);
    return {
      title: post.title,
      description: post.excerpt,
    };
  } catch {
    return { title: "Post Not Found" };
  }
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;

  let post: Post;
  try {
    post = await apiFetch<Post>(`/api/v1/cms/posts/${slug}`);
  } catch {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
      <nav className="text-sm text-ink-muted mb-8" aria-label="Breadcrumb">
        <Link href="/blog" className="hover:text-ink">Blog</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{post.title}</span>
      </nav>

      <header>
        <div className="flex gap-2 flex-wrap mb-4">
          {post.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-0.5 bg-bg rounded-full text-xs text-ink-muted">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-semibold text-ink tracking-tight">
          {post.title}
        </h1>
        <p className="mt-3 text-ink-muted">
          {new Date(post.publishedAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </header>

      {post.coverImageUrl && (
        <div className="mt-8 aspect-[16/9] rounded-lg overflow-hidden bg-bg">
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="mt-8 prose prose-ink max-w-none">
        <div className="text-ink leading-relaxed whitespace-pre-wrap">{post.content}</div>
      </div>

      <div className="mt-12 pt-8 border-t border-border">
        <Link href="/blog" className="text-primary hover:underline">
          ← Back to Blog
        </Link>
      </div>
    </article>
  );
}
