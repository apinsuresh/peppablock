"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, Eye, Layers, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { searchProductsSync } from "@/services/productService";
import { formatINR } from "@/services/cartService";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

interface ExploreClientProps {
  categories: CategoryItem[];
  products: Product[];
}

function formatCompactCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count % 1000 === 0 ? 0 : 1)}K`;
  }
  return String(count);
}

export function ExploreClient({ categories, products }: ExploreClientProps) {
  const { wishlistCount, isHydrated } = useStore();
  const [activeSlug, setActiveSlug] = useState<CategorySlug>("all");
  const [query, setQuery] = useState("");

  // Expand catalog tiles with alternate gallery images so the 3-column Explore grid feels rich & full
  const exploreTiles = useMemo(() => {
    const byCategory =
      activeSlug === "all"
        ? products
        : products.filter((p) => p.collections.includes(activeSlug));

    const matched = searchProductsSync(byCategory, query);

    const tiles: {
      key: string;
      product: Product;
      imageUrl: string;
      imageAlt: string;
      isMultiImage: boolean;
      statLabel: string;
    }[] = [];

    for (const product of matched) {
      tiles.push({
        key: `${product.id}-0`,
        product,
        imageUrl: product.images[0].url,
        imageAlt: product.images[0].alt,
        isMultiImage: product.images.length > 1,
        statLabel: `${formatCompactCount(product.likesCount)}`,
      });

      // Surface additional angles as distinct discovery tiles in "All" view when not searching
      if (activeSlug === "all" && !query.trim() && product.images.length > 1) {
        product.images.slice(1).forEach((img, idx) => {
          tiles.push({
            key: `${product.id}-${idx + 1}`,
            product,
            imageUrl: img.url,
            imageAlt: img.alt,
            isMultiImage: false,
            statLabel: formatINR(product.price),
          });
        });
      }
    }

    return tiles;
  }, [products, activeSlug, query]);

  return (
    <div className="min-h-screen bg-brand-white pb-28 md:pb-16">
      {/* Sticky Instagram-style Search + Saved Header */}
      <div className="sticky top-14 z-30 border-b border-brand-border bg-brand-white/95 backdrop-blur-md md:top-16">
        <div className="mx-auto max-w-[1440px] px-3 py-2.5 md:px-10 md:py-3 lg:px-12 xl:px-14">
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-grey"
                strokeWidth={2}
              />
              <input
                id="explore-search-input"
                name="explore-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Kaayaa essentials..."
                className="w-full rounded-full bg-[#F1F1F1] py-2.5 pl-10 pr-9 text-sm text-brand-charcoal placeholder:text-brand-grey focus:bg-[#EAEAEA] focus:outline-none focus:ring-2 focus:ring-[#D71920]/25"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-brand-grey hover:text-brand-charcoal"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            <Link
              href="/wishlist"
              aria-label={`Saved items (${isHydrated ? wishlistCount : 0})`}
              className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey"
            >
              <Bookmark className="h-5 w-5" strokeWidth={1.9} />
              {isHydrated && wishlistCount > 0 ? (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#D71920]" />
              ) : null}
            </Link>
          </div>

          {/* Minimal horizontal category filter pills */}
          <div
            className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Explore categories"
          >
            {categories.map((cat) => {
              const active = activeSlug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSlug(cat.slug)}
                  className={`flex-shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#D71920] text-brand-white"
                      : "bg-[#F1F1F1] text-brand-charcoal hover:bg-[#E5E5E5]"
                  }`}
                >
                  {cat.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tight Instagram-style 3-Column Portrait Grid */}
      <div className="mx-auto max-w-[1440px] md:px-10 md:pt-5 lg:px-12 xl:px-14">
        {exploreTiles.length === 0 ? (
          <div className="mx-4 my-14 rounded-2xl border border-brand-border bg-brand-light-grey px-6 py-14 text-center md:mx-0">
            <p className="text-sm font-bold text-brand-charcoal">
              No matches for &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-xs text-brand-grey">
              Try searching for kitchen, storage, oil dispenser, or tumbler.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveSlug("all");
              }}
              className="mt-4 rounded-full bg-[#D71920] px-5 py-2 text-xs font-semibold text-brand-white hover:opacity-90"
            >
              Reset Explore
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-[2px] bg-brand-white md:grid-cols-4 md:gap-2 xl:grid-cols-5">
            {exploreTiles.map((tile, idx) => (
              <motion.div
                key={tile.key}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.24) }}
              >
                <Link
                  href={`/products/${tile.product.handle}`}
                  className="group relative block aspect-[3/4] w-full overflow-hidden bg-brand-light-grey md:rounded-lg"
                  aria-label={`${tile.product.shortTitle} — ${formatINR(
                    tile.product.price
                  )}`}
                >
                  <Image
                    src={tile.imageUrl}
                    alt={tile.imageAlt}
                    fill
                    priority={idx < 6}
                    sizes="(max-width: 768px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Subtle bottom dark scrim for crisp metric readability */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  {/* Top-right multi-photo indicator */}
                  {tile.isMultiImage ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 top-2 drop-shadow"
                    >
                      <Layers
                        className="h-4 w-4 text-white"
                        strokeWidth={2.1}
                      />
                    </span>
                  ) : null}

                  {/* Bottom-left Instagram-style view/price overlay */}
                  <div className="pointer-events-none absolute bottom-1.5 left-1.5 flex items-center gap-1 text-[11px] font-semibold leading-none text-white drop-shadow sm:bottom-2 sm:left-2">
                    <Eye className="h-3.5 w-3.5 opacity-95" strokeWidth={2.2} />
                    <span className="tabular-nums">{tile.statLabel}</span>
                  </div>

                  {/* Subtle hover price pill on desktop */}
                  <div className="pointer-events-none absolute bottom-2 right-2 hidden rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-bold text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 md:block">
                    {formatINR(tile.product.price)}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
