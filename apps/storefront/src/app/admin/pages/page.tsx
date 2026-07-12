"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "@nexora/ui";

interface Page {
  _id: string;
  title: string;
  slug: string;
  isPublished: boolean;
  updatedAt: string;
}

export default function AdminPagesPage() {
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPages = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/cms/admin/pages", { credentials: "include" });
      if (res.ok) {
        setPages((await res.json()) as Page[]);
      }
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const deletePage = async (id: string) => {
    if (!confirm("Delete this page?")) return;
    await fetch(`/api/v1/cms/admin/pages/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    fetchPages();
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav className="text-sm text-ink-muted mb-4" aria-label="Breadcrumb">
        <Link href="/admin" className="hover:text-ink">Admin</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Pages</span>
      </nav>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-semibold text-ink">Pages</h1>
        <Button size="sm">New Page</Button>
      </div>

      {loading ? (
        <div className="mt-8 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 bg-bg animate-pulse rounded" />
          ))}
        </div>
      ) : pages.length === 0 ? (
        <div className="mt-12 text-center text-ink-muted">No pages yet.</div>
      ) : (
        <div className="mt-8 border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-bg">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-ink-muted">Title</th>
                <th className="text-left p-4 text-sm font-medium text-ink-muted">Slug</th>
                <th className="text-left p-4 text-sm font-medium text-ink-muted">Status</th>
                <th className="text-right p-4 text-sm font-medium text-ink-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page) => (
                <tr key={page._id} className="border-t border-border">
                  <td className="p-4 font-medium text-ink">{page.title}</td>
                  <td className="p-4 text-ink-muted">/{page.slug}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      page.isPublished ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                    }`}>
                      {page.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => deletePage(page._id)} className="text-sm text-ink-muted hover:text-error">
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
