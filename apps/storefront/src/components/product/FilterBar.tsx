"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

interface FilterBarProps {
  materials: string[];
}

export function FilterBar({ materials }: FilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
      return params.toString();
    },
    [searchParams],
  );

  const currentMaterial = searchParams.get("material") ?? "";
  const currentSort = searchParams.get("sortBy") ?? "newest";
  const currentMinPrice = searchParams.get("minPrice") ?? "";
  const currentMaxPrice = searchParams.get("maxPrice") ?? "";

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-surface border border-border rounded-lg">
      {/* Material filter */}
      <div className="flex flex-col">
        <label htmlFor="material" className="text-xs font-medium text-ink-muted mb-1">
          Material
        </label>
        <select
          id="material"
          value={currentMaterial}
          onChange={(e) => {
            router.push(`?${createQueryString("material", e.target.value)}`);
          }}
          className="h-9 px-3 rounded-md border border-border bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">All Materials</option>
          {materials.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Price range */}
      <div className="flex flex-col">
        <label htmlFor="minPrice" className="text-xs font-medium text-ink-muted mb-1">
          Min Price
        </label>
        <input
          id="minPrice"
          type="number"
          placeholder="£0"
          value={currentMinPrice}
          onChange={(e) => {
            router.push(`?${createQueryString("minPrice", e.target.value)}`);
          }}
          className="h-9 w-24 px-3 rounded-md border border-border bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="maxPrice" className="text-xs font-medium text-ink-muted mb-1">
          Max Price
        </label>
        <input
          id="maxPrice"
          type="number"
          placeholder="£∞"
          value={currentMaxPrice}
          onChange={(e) => {
            router.push(`?${createQueryString("maxPrice", e.target.value)}`);
          }}
          className="h-9 w-24 px-3 rounded-md border border-border bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Sort */}
      <div className="flex flex-col">
        <label htmlFor="sortBy" className="text-xs font-medium text-ink-muted mb-1">
          Sort By
        </label>
        <select
          id="sortBy"
          value={currentSort}
          onChange={(e) => {
            router.push(`?${createQueryString("sortBy", e.target.value)}`);
          }}
          className="h-9 px-3 rounded-md border border-border bg-surface text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="newest">Newest</option>
          <option value="price">Price</option>
        </select>
      </div>

      {/* Clear filters */}
      {(currentMaterial || currentMinPrice || currentMaxPrice) && (
        <button
          onClick={() => {
            router.push("/shop");
          }}
          className="mt-5 text-sm text-ink-muted hover:text-ink underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
