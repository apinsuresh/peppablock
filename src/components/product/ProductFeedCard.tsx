"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Heart,
  MoreHorizontal,
  Share2,
  ShoppingBag,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/services/cartService";
import type { Product } from "@/types/commerce";

interface ProductFeedCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductFeedCard({
  product,
  priority = false,
}: ProductFeedCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, isHydrated, showToast } =
    useStore();
  const saved = isHydrated && isWishlisted(product.id);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/products/${product.handle}`
        : `/products/${product.handle}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: product.title,
          text: product.subtitle,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      showToast("Product link copied to clipboard");
    } catch {
      showToast("Unable to share link on this device");
    }
  };

  return (
    <article className="border-b border-brand-border bg-brand-white">
      {/* Instagram-style Profile Post Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5">
        <Link
          href={`/categories/${product.category}`}
          className="group flex items-center gap-2.5"
        >
          {/* Circular Avatar with Active Red Story Ring */}
          <span className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-red p-[2px]">
            <span className="flex h-full w-full items-center justify-center rounded-full border-[1.5px] border-brand-white bg-brand-charcoal text-[10px] font-extrabold tracking-tight text-brand-white">
              PB
            </span>
          </span>

          {/* Handle + Verified Check + Category subtitle */}
          <div className="leading-tight">
            <p className="flex items-center gap-1 text-[13px] font-bold tracking-tight text-brand-charcoal group-hover:text-brand-red">
              <span>peppablock</span>
              <BadgeCheck
                className="h-3.5 w-3.5 fill-brand-red text-brand-white"
                aria-label="Verified brand"
              />
            </p>
            <p className="text-[11px] font-medium capitalize text-brand-grey">
              {product.category.replace("-", " ")}
              {product.badge === "BESTSELLER"
                ? " · Bestseller"
                : product.badge === "NEW"
                ? " · New Arrival"
                : ""}
            </p>
          </div>
        </Link>

        {/* Right: Minimal tag + three-dot menu / view link */}
        <div className="flex items-center gap-2">
          {product.badge ? (
            <span
              className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold tracking-wider ${
                product.badge === "NEW"
                  ? "bg-brand-charcoal text-brand-white"
                  : "bg-[#FCE8E9] text-brand-red"
              }`}
            >
              {product.badge}
            </span>
          ) : null}
          <Link
            href={`/products/${product.handle}`}
            aria-label={`View ${product.shortTitle}`}
            className="flex h-8 w-8 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey hover:text-brand-red"
          >
            <MoreHorizontal className="h-5 w-5" strokeWidth={1.8} />
          </Link>
        </div>
      </div>

      {/* Large Clean Product Photography */}
      <Link
        href={`/products/${product.handle}`}
        className="relative block aspect-square w-full overflow-hidden bg-brand-light-grey"
        aria-label={`View ${product.title}`}
      >
        <Image
          src={product.images[0].url}
          alt={product.images[0].alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover transition-transform duration-500 hover:scale-[1.02]"
        />
      </Link>

      {/* Action Bar */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.82 }}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            aria-pressed={saved}
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal hover:bg-brand-light-grey"
          >
            <Heart
              className={`h-6 w-6 transition-colors ${
                saved ? "fill-brand-red text-brand-red" : "text-brand-charcoal"
              }`}
              strokeWidth={1.8}
            />
          </motion.button>

          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${product.shortTitle}`}
            className="text-brand-charcoal transition-colors hover:text-brand-red"
          >
            <Share2 className="h-[21px] w-[21px]" strokeWidth={1.8} />
          </button>

          <Link
            href={`/products/${product.handle}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-charcoal transition-colors hover:text-brand-red"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => addToCart(product.id, 1)}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-red px-4 py-2 text-xs font-semibold text-brand-white transition-opacity hover:opacity-90"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Add to Cart</span>
        </motion.button>
      </div>

      {/* Title, Price & Caption */}
      <div className="px-4 pb-5 pt-3">
        <div className="flex items-baseline justify-between gap-3">
          <Link
            href={`/products/${product.handle}`}
            className="text-[15px] font-semibold leading-snug text-brand-charcoal hover:text-brand-red"
          >
            {product.title}
          </Link>
          <div className="flex flex-shrink-0 items-baseline gap-1.5">
            <span className="text-base font-bold text-brand-charcoal">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="text-xs text-brand-grey line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-brand-grey">
          {product.feedCaption}
        </p>
      </div>
    </article>
  );
}
