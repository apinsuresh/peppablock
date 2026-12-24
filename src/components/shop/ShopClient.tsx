"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CategoryStories } from "@/components/navigation/CategoryStories";
import { ProductCard } from "@/components/product/ProductCard";
import { searchProductsSync } from "@/services/productService";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

interface ShopClientProps {
  categories: CategoryItem[];
  products: Product[];
}

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export function ShopClient({ categories, products }: ShopClientProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [activeCategory, setActiveCategory] = useState<CategorySlug>("all");
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    const byCategory =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.collections.includes(activeCategory));

    const bySearch = searchProductsSync(byCategory, query);

    const sorted = [...bySearch];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [products, activeCategory, query, sortBy]);

  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-[1440px] px-4 py-8 md:px-10 md:py-12 lg:px-12 xl:px-14">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
            Catalog
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
            Shop All Essentials
          </h1>
          <p className="mt-2 max-w-xl text-sm text-brand-grey md:text-base">
            Clean, functional, modern home and kitchen pieces crafted for daily
            routines.
          </p>
        </div>
      </div>

      {/* Category Story Strip */}
      <div className="border-b border-brand-border bg-brand-white">
        <div className="mx-auto max-w-[1440px] md:px-10 lg:px-12 xl:px-14">
          <CategoryStories
            categories={categories}
            activeSlug={activeCategory}
            onSelect={setActiveCategory}
          />
        </div>
      </div>

      {/* Toolbar */}
      <div className="mx-auto max-w-[1440px] px-4 py-5 md:px-10 lg:px-12 xl:px-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-grey" />
            <input
              id="shop-filter-search"
              name="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by product name or category..."
              className="w-full rounded-full border border-brand-border bg-brand-light-grey py-2.5 pl-10 pr-9 text-sm text-brand-charcoal placeholder:text-brand-grey focus:border-brand-charcoal focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-grey hover:text-brand-charcoal"
                aria-label="Clear filter"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs font-medium text-brand-grey">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </span>
            <label className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-white px-3.5 py-2 text-xs font-medium text-brand-charcoal">
              <SlidersHorizontal className="h-3.5 w-3.5 text-brand-grey" />
              <select
                id="shop-sort-select"
                name="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                aria-label="Sort products"
                className="bg-transparent text-xs font-semibold text-brand-charcoal focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </label>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="my-12 rounded-2xl border border-brand-border bg-brand-light-grey px-6 py-16 text-center">
            <p className="text-base font-semibold text-brand-charcoal">
              No products found
            </p>
            <p className="mt-1 text-sm text-brand-grey">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
              className="mt-5 rounded-full bg-brand-red px-6 py-2.5 text-xs font-semibold text-brand-white hover:opacity-90"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 pb-12 sm:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={idx < 4}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
