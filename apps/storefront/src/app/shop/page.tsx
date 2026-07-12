import type { Metadata } from "next";
import { Suspense } from "react";

import { FilterBar } from "../../components/product/FilterBar";
import { ProductCard } from "../../components/product/ProductCard";
import { apiFetch } from "../../lib/api";

export const dynamic = "force-dynamic";

interface Product {
  _id: string;
  name: string;
  slug: string;
  pricePence: number;
  material?: string;
  images: Array<{ url: string; alt: string }>;
}

interface PaginatedResponse {
  data: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const metadata: Metadata = {
  title: "Shop All Furniture",
  description:
    "Browse our collection of premium furniture. Sofas, chairs, tables, and more — crafted to last.",
};

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    material?: string;
    minPrice?: string;
    maxPrice?: string;
    room?: string;
    sortBy?: string;
    order?: string;
    page?: string;
  }>;
}

async function ProductGrid({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const queryString = new URLSearchParams(
    Object.entries(params).filter(([_, v]) => v !== undefined) as [string, string][],
  ).toString();

  const result = await apiFetch<PaginatedResponse>(`/api/v1/products?${queryString}`);

  if (result.data.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-ink-muted text-lg">No products found.</p>
        <p className="text-ink-muted mt-2">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {result.data.map((product) => (
          <ProductCard
            key={product._id}
            name={product.name}
            slug={product.slug}
            pricePence={product.pricePence}
            material={product.material}
            imageUrl={product.images[0]?.url}
            imageAlt={product.images[0]?.alt}
          />
        ))}
      </div>

      {/* Pagination */}
      {result.pagination.totalPages > 1 && (
        <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: result.pagination.totalPages }, (_, i) => i + 1).map(
            (pageNum) => {
              const params = new URLSearchParams(queryString);
              params.set("page", String(pageNum));
              return (
                <a
                  key={pageNum}
                  href={`/shop?${params.toString()}`}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    pageNum === result.pagination.page
                      ? "bg-primary text-white"
                      : "border border-border text-ink hover:bg-bg"
                  }`}
                  aria-current={pageNum === result.pagination.page ? "page" : undefined}
                >
                  {pageNum}
                </a>
              );
            },
          )}
        </nav>
      )}
    </>
  );
}

async function FilterSection() {
  const result = await apiFetch<PaginatedResponse>("/api/v1/products?limit=1");

  const materials = new Set<string>();
  result.data.forEach((p) => {
    if (p.material) materials.add(p.material);
  });

  return <FilterBar materials={Array.from(materials)} />;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-display font-semibold text-ink tracking-tight">
          Shop All Furniture
        </h1>
        <p className="mt-2 text-ink-muted">
          Premium pieces crafted to last, designed to inspire.
        </p>
      </div>

      <Suspense fallback={<div className="h-16 bg-bg animate-pulse rounded-lg" />}>
        <div className="mb-8">
          <FilterSection />
        </div>
      </Suspense>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/3] bg-bg rounded-lg" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-bg rounded w-3/4" />
                  <div className="h-3 bg-bg rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        }
      >
        <ProductGrid searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
