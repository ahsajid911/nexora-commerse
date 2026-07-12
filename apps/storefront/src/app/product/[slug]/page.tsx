import { Button } from "@nexora/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductCard } from "../../../components/product/ProductCard";
import { apiFetch, formatPrice } from "../../../lib/api";

export const dynamic = "force-dynamic";

interface ProductImage {
  url: string;
  alt: string;
}

interface ProductVariant {
  sku: string;
  label: string;
  priceModifierPence: number;
  stock: number;
}

interface ProductDimensions {
  widthCm: number;
  heightCm: number;
  depthCm: number;
}

interface Product {
  _id: string;
  name: string;
  slug: string;
  categoryId: string;
  description?: string;
  material?: string;
  dimensions?: ProductDimensions;
  pricePence: number;
  images: ProductImage[];
  variants: ProductVariant[];
  leadTimeDays: number;
  isActive: boolean;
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

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await apiFetch<Product>(`/api/v1/products/${slug}`);
    return {
      title: product.name,
      description:
        product.description?.slice(0, 160) ??
        `${product.name} — premium furniture from Nexora Commerce.`,
    };
  } catch {
    return { title: "Product Not Found" };
  }
}

async function RelatedProducts({ categoryId, currentSlug }: { categoryId: string; currentSlug: string }) {
  try {
    const result = await apiFetch<PaginatedResponse>(
      `/api/v1/products?category=${categoryId}&limit=4`,
    );

    const related = result.data.filter((p) => p.slug !== currentSlug).slice(0, 4);

    if (related.length === 0) return null;

    return (
      <section className="mt-16 sm:mt-24">
        <h2 className="text-2xl sm:text-3xl font-display font-semibold text-ink tracking-tight">
          You May Also Like
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((product) => (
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
      </section>
    );
  } catch {
    return null;
  }
}

function DeliveryEstimate({ leadTimeDays }: { leadTimeDays: number }) {
  const now = new Date();
  const minDate = new Date(now);
  minDate.setDate(now.getDate() + leadTimeDays);
  const maxDate = new Date(now);
  maxDate.setDate(now.getDate() + leadTimeDays + 3);

  const formatShort = (d: Date) =>
    d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

  return (
    <div className="flex items-center gap-2 text-sm text-ink-muted">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="1" y="3" width="14" height="10" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <path d="M4 3V1.5M12 3V1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span>
        Delivery: {formatShort(minDate)} – {formatShort(maxDate)}
      </span>
    </div>
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  let product: Product;
  try {
    product = await apiFetch<Product>(`/api/v1/products/${slug}`);
  } catch {
    notFound();
  }

  const basePrice = product.pricePence;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-ink-muted mb-8" aria-label="Breadcrumb">
        <a href="/shop" className="hover:text-ink">
          Shop
        </a>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div className="aspect-square bg-bg rounded-lg flex items-center justify-center overflow-hidden">
            {product.images[0] ? (
              <img
                src={product.images[0].url}
                alt={product.images[0].alt}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-ink-muted">{product.name}</span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-2">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className="aspect-square bg-bg rounded-md overflow-hidden border border-border"
                >
                  <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-display font-semibold text-ink tracking-tight">
            {product.name}
          </h1>

          <p className="mt-4 text-2xl font-semibold text-ink">{formatPrice(basePrice)}</p>

          {product.material && (
            <p className="mt-2 text-sm text-ink-muted">Material: {product.material}</p>
          )}

          {/* Variants */}
          {product.variants.length > 0 && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-ink mb-2">Options</label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.sku}
                    className="px-4 py-2 rounded-md border border-border text-sm font-medium hover:border-border-strong transition-colors"
                  >
                    {variant.label}
                    {variant.priceModifierPence > 0 && (
                      <span className="ml-2 text-ink-muted">
                        +{formatPrice(variant.priceModifierPence)}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <Button size="lg" className="w-full sm:w-auto">
              Add to Cart
            </Button>
          </div>

          <div className="mt-6">
            <DeliveryEstimate leadTimeDays={product.leadTimeDays} />
          </div>

          {/* Description */}
          {product.description && (
            <div className="mt-8 border-t border-border pt-8">
              <h2 className="text-lg font-semibold text-ink mb-3">About This Piece</h2>
              <p className="text-ink-muted leading-relaxed">{product.description}</p>
            </div>
          )}

          {/* Dimensions */}
          {product.dimensions && (
            <div className="mt-6 border-t border-border pt-6">
              <h2 className="text-lg font-semibold text-ink mb-3">Dimensions</h2>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-ink-muted">Width</p>
                  <p className="text-base font-medium text-ink">{product.dimensions.widthCm} cm</p>
                </div>
                <div>
                  <p className="text-sm text-ink-muted">Height</p>
                  <p className="text-base font-medium text-ink">{product.dimensions.heightCm} cm</p>
                </div>
                <div>
                  <p className="text-sm text-ink-muted">Depth</p>
                  <p className="text-base font-medium text-ink">{product.dimensions.depthCm} cm</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <RelatedProducts categoryId={product.categoryId} currentSlug={product.slug} />
    </div>
  );
}
