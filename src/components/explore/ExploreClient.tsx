"use client";

import React, { useMemo, useState } from "react";
import { LayoutGrid, Rows3 } from "lucide-react";
import { CategoryStories } from "@/components/navigation/CategoryStories";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFeedCard } from "@/components/product/ProductFeedCard";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

interface ExploreClientProps {
  categories: CategoryItem[];
  products: Product[];
}

export function ExploreClient({ categories, products }: ExploreClientProps) {
  const [activeSlug, setActiveSlug] = useState<CategorySlug>("all");
  const [viewMode, setViewMode] = useState<"feed" | "grid">("feed");

  const filtered = useMemo(() => {
    if (activeSlug === "all") return products;
    return products.filter((p) => p.collections.includes(activeSlug));
  }, [products, activeSlug]);

  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-brand-charcoal md:text-2xl">
              Explore
            </h1>
            <p className="text-xs text-brand-grey md:text-sm">
              Visual discovery feed of everyday favorites
            </p>
          </div>
          <div className="inline-flex rounded-full border border-brand-border bg-brand-light-grey p-1">
            <button
              type="button"
              onClick={() => setViewMode("feed")}
              aria-label="Feed view"
              aria-pressed={viewMode === "feed"}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                viewMode === "feed"
                  ? "bg-brand-white text-brand-red shadow-sm"
                  : "text-brand-grey hover:text-brand-charcoal"
              }`}
            >
              <Rows3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                viewMode === "grid"
                  ? "bg-brand-white text-brand-red shadow-sm"
                  : "text-brand-grey hover:text-brand-charcoal"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mx-auto max-w-7xl border-t border-brand-border md:px-6 lg:px-8">
          <CategoryStories
            categories={categories}
            activeSlug={activeSlug}
            onSelect={setActiveSlug}
          />
        </div>
      </div>

      {viewMode === "feed" ? (
        <div className="mx-auto max-w-xl pb-12 md:border-x md:border-brand-border">
          {filtered.map((product, idx) => (
            <ProductFeedCard
              key={product.id}
              product={product}
              priority={idx < 2}
            />
          ))}
        </div>
      ) : (
        <div className="mx-auto max-w-7xl px-4 py-6 pb-12 md:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={idx < 4}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
