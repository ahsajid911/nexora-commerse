"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "@nexora/ui";
import { formatPrice } from "../../../lib/api";

interface Product {
  _id: string;
  name: string;
  slug: string;
  pricePence: number;
  material?: string;
  isActive: boolean;
  variants: Array<{ stock: number }>;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchProducts = async (p: number) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/v1/admin/products?page=${p}&limit=10`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setProducts(data.data as Product[]);
        setPagination(data.pagination as Pagination);
      }
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const toggleActive = async (productId: string, isActive: boolean) => {
    await fetch(`/api/v1/admin/products/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isActive: !isActive }),
    });
    fetchProducts(page);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <nav className="text-sm text-ink-muted mb-4" aria-label="Breadcrumb">
        <Link href="/admin" className="hover:text-ink">Admin</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Products</span>
      </nav>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-semibold text-ink">Products</h1>
        <Button size="sm">Add Product</Button>
      </div>

      {loading ? (
        <div className="mt-8 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 bg-bg animate-pulse rounded" />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-8 border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-bg">
                <tr>
                  <th className="text-left p-4 text-sm font-medium text-ink-muted">Name</th>
                  <th className="text-left p-4 text-sm font-medium text-ink-muted">Price</th>
                  <th className="text-left p-4 text-sm font-medium text-ink-muted">Stock</th>
                  <th className="text-left p-4 text-sm font-medium text-ink-muted">Status</th>
                  <th className="text-right p-4 text-sm font-medium text-ink-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
                  return (
                    <tr key={product._id} className="border-t border-border">
                      <td className="p-4">
                        <p className="font-medium text-ink">{product.name}</p>
                        <p className="text-sm text-ink-muted">{product.material}</p>
                      </td>
                      <td className="p-4 text-ink">{formatPrice(product.pricePence)}</td>
                      <td className="p-4 text-ink">{totalStock}</td>
                      <td className="p-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            product.isActive
                              ? "bg-success/10 text-success"
                              : "bg-error/10 text-error"
                          }`}
                        >
                          {product.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => toggleActive(product._id, product.isActive)}
                          className="text-sm text-ink-muted hover:text-ink"
                        >
                          {product.isActive ? "Deactivate" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="mt-4 flex justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <span className="px-4 py-2 text-sm text-ink">
                Page {page} of {pagination.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                disabled={page === pagination.totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
