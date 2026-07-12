import Link from "next/link";

import { formatPrice } from "../../lib/api";

interface ProductCardProps {
  name: string;
  slug: string;
  pricePence: number;
  material?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export function ProductCard({
  name,
  slug,
  pricePence,
  material,
  imageUrl,
  imageAlt,
}: ProductCardProps) {
  return (
    <Link
      href={`/product/${slug}`}
      className="group block rounded-lg border border-border bg-surface overflow-hidden hover:border-border-strong transition-colors"
    >
      <div className="aspect-[4/3] bg-bg flex items-center justify-center overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={imageAlt ?? name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-sm text-ink-muted">{name}</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-base font-medium text-ink group-hover:text-primary transition-colors">
          {name}
        </h3>
        {material && (
          <p className="mt-1 text-sm text-ink-muted">{material}</p>
        )}
        <p className="mt-2 text-base font-semibold text-ink">
          {formatPrice(pricePence)}
        </p>
      </div>
    </Link>
  );
}
