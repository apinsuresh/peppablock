"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/services/cartService";
import type { Product } from "@/types/commerce";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, isHydrated } = useStore();
  const saved = isHydrated && isWishlisted(product.id);
  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) *
            100
        )
      : null;

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-brand-border bg-brand-light-grey transition-colors duration-300 md:border-[#242424] md:bg-[#141414] lg:rounded-2xl lg:group-hover:border-[#D71920]/70">
        <Link
          href={`/products/${product.handle}`}
          className="block h-full w-full"
          aria-label={product.title}
        >
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Minimal badge */}
        {product.badge ? (
          <span
            className={`pointer-events-none absolute left-2.5 top-2.5 rounded px-2 py-0.5 text-[10px] font-bold tracking-wider ${
              product.badge === "NEW"
                ? "bg-brand-charcoal text-brand-white"
                : "bg-brand-red text-brand-white"
            }`}
          >
            {product.badge}
          </span>
        ) : null}

        {/* Wishlist toggle */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={saved}
          className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-brand-border bg-brand-white/95 text-brand-charcoal shadow-sm transition-colors hover:border-brand-red md:border-[#2F2F2F] md:bg-[#141414]/90 md:text-white"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              saved
                ? "fill-brand-red text-brand-red"
                : "text-brand-charcoal md:text-white"
            }`}
            strokeWidth={1.9}
          />
        </motion.button>

        {/* Quick Add button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product.id, 1);
          }}
          aria-label={`Add ${product.shortTitle} to cart`}
          className="absolute bottom-2.5 right-2.5 z-10 flex h-9 items-center gap-1 rounded-full bg-brand-white/95 px-3 text-xs font-semibold text-brand-charcoal shadow-sm ring-1 ring-brand-border transition-all duration-200 hover:bg-brand-red hover:text-brand-white hover:ring-brand-red md:bg-[#D71920] md:text-white md:ring-0 md:hover:bg-[#b8141a] lg:h-10 lg:px-4 lg:text-[13px]"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Add</span>
        </motion.button>
      </div>

      {/* Product meta */}
      <div className="mt-3 flex flex-1 flex-col lg:mt-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-brand-grey md:text-[#8E8E8E]">
          {product.category.replace("-", " ")}
        </p>
        <Link
          href={`/products/${product.handle}`}
          className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-brand-charcoal transition-colors hover:text-brand-red md:text-[#F5F5F5] md:hover:text-[#FF4D54] lg:text-[15px]"
        >
          {product.title}
        </Link>
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-sm font-bold text-brand-charcoal md:text-base md:text-white">
            {formatINR(product.price)}
          </span>
          {product.compareAtPrice ? (
            <span className="text-xs text-brand-grey line-through md:text-[#7A7A7A]">
              {formatINR(product.compareAtPrice)}
            </span>
          ) : null}
          {discount ? (
            <span className="text-[11px] font-semibold text-brand-red md:text-[#FF4D54]">
              {discount}% off
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
