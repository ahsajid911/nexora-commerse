import type { Metadata } from "next";
import { Suspense } from "react";

import { FilterBar } from "../../../components/product/FilterBar";
import { ProductCard } from "../../../components/product/ProductCard";
import { apiFetch } from "../../../lib/api";

export const dynamic = "force-dynamic";

interface Product {
  _id: string;
  name: string;
  slug: string;
  pricePence: number;
  material?: string;
  images: Array<{ url: string; alt: string }>;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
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

interface CategoryPageProps {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<{
    material?: string;
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
    page?: string;
  }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = await apiFetch<Category>(`/api/v1/categories/${categorySlug}`);

  return {
    title: category.name,
    description: category.description ?? `Shop ${category.name} at Nexora Commerce.`,
  };
}

async function CategoryProductGrid({
  categorySlug,
  searchParams,
}: {
  categorySlug: string;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const queryString = new URLSearchParams(
    Object.entries(params).filter(([_, v]) => v !== undefined) as [string, string][],
  ).toString();

  const result = await apiFetch<PaginatedResponse>(
    `/api/v1/products?category=${categorySlug}&${queryString}`,
  );

  if (result.data.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-ink-muted text-lg">No products in this category yet.</p>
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

      {result.pagination.totalPages > 1 && (
        <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
          {Array.from({ length: result.pagination.totalPages }, (_, i) => i + 1).map(
            (pageNum) => {
              const params = new URLSearchParams(queryString);
              params.set("page", String(pageNum));
              return (
                <a
                  key={pageNum}
                  href={`/shop/${categorySlug}?${params.toString()}`}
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

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = await apiFetch<Category>(`/api/v1/categories/${categorySlug}`);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <nav className="text-sm text-ink-muted mb-4" aria-label="Breadcrumb">
          <a href="/shop" className="hover:text-ink">
            Shop
          </a>
          <span className="mx-2">/</span>
          <span className="text-ink">{category.name}</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-display font-semibold text-ink tracking-tight">
          {category.name}
        </h1>
        {category.description && (
          <p className="mt-2 text-ink-muted">{category.description}</p>
        )}
      </div>

      <Suspense fallback={<div className="h-16 bg-bg animate-pulse rounded-lg" />}>
        <div className="mb-8">
          <FilterBar materials={[]} />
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
        <CategoryProductGrid categorySlug={categorySlug} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
