"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "@nexora/ui";
import { formatPrice } from "../../../lib/api";
import { useAuth } from "../../../lib/auth";

interface WishlistProduct {
  _id: string;
  name: string;
  slug: string;
  pricePence: number;
  material?: string;
  imageUrl?: string;
}

export default function WishlistPage() {
  const { user, loading: authLoading } = useAuth();
  const [products, setProducts] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem("accessToken");
    fetch("/api/v1/users/wishlist", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setProducts(data as WishlistProduct[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  const removeItem = async (productId: string) => {
    const token = localStorage.getItem("accessToken");
    await fetch(`/api/v1/users/wishlist/${productId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts((prev) => prev.filter((p) => p._id !== productId));
  };

  if (authLoading || loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-bg rounded w-1/3" />
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-48 bg-bg rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <h1 className="text-2xl font-display font-semibold text-ink">Wishlist</h1>
        <p className="mt-4 text-ink-muted">Please sign in to view your wishlist.</p>
        <Link href="/auth/login">
          <Button className="mt-4">Sign In</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <nav className="text-sm text-ink-muted mb-4" aria-label="Breadcrumb">
        <Link href="/account" className="hover:text-ink">Account</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Wishlist</span>
      </nav>

      <h1 className="text-3xl font-display font-semibold text-ink">Wishlist</h1>

      {products.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-ink-muted">Your wishlist is empty.</p>
          <Link href="/shop">
            <Button className="mt-4">Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4">
          {products.map((product) => (
            <div key={product._id} className="border border-border rounded-lg overflow-hidden">
              <Link href={`/product/${product.slug}`}>
                <div className="aspect-square bg-bg flex items-center justify-center">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-sm text-ink-muted">{product.name}</span>
                  )}
                </div>
              </Link>
              <div className="p-3">
                <Link href={`/product/${product.slug}`}>
                  <h3 className="text-sm font-medium text-ink hover:text-primary">{product.name}</h3>
                </Link>
                <p className="text-sm font-semibold text-ink mt-1">{formatPrice(product.pricePence)}</p>
                <button
                  onClick={() => removeItem(product._id)}
                  className="mt-2 text-xs text-ink-muted hover:text-error"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
