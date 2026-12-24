"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Flame,
  Layers,
  Leaf,
  ShoppingCart,
  Star,
  Wind,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/services/cartService";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

interface DesktopShowcaseProps {
  categories: CategoryItem[];
  activeSlug: CategorySlug;
  onSelectCategory: (slug: CategorySlug) => void;
  featuredProduct: Product;
}

const FEATURE_HIGHLIGHTS = [
  { icon: Wind, line1: "Dual-mode", line2: "Spray & Pour" },
  { icon: Leaf, line1: "Reduces Oil", line2: "Waste up to 40%" },
  { icon: Layers, line1: "Wide-mouth", line2: "Easy Refills" },
];

export function DesktopShowcase({
  categories,
  activeSlug,
  onSelectCategory,
  featuredProduct,
}: DesktopShowcaseProps) {
  const { addToCart } = useStore();

  // Prefer the warm lifestyle countertop photo if available, matching the editorial showcase
  const spotlightImage =
    featuredProduct.images[1] ?? featuredProduct.images[0];

  const discountPct =
    featuredProduct.compareAtPrice &&
    featuredProduct.compareAtPrice > featuredProduct.price
      ? Math.round(
          ((featuredProduct.compareAtPrice - featuredProduct.price) /
            featuredProduct.compareAtPrice) *
            100
        )
      : null;

  return (
    <div className="hidden bg-[#050505] text-white lg:block">
      {/* 1. Full-width Category Navigation */}
      <section
        aria-label="Shop by category"
        className="relative w-full overflow-hidden border-b border-[#1A1A1A] bg-[#050505] py-10 xl:py-12"
      >
        {/* Subtle crimson ambient glow on far right edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-full w-96 bg-[radial-gradient(circle_at_center,rgba(215,25,32,0.16),transparent_68%)]"
        />

        <div className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-10 xl:gap-10 xl:px-14">
          {/* Left Title */}
          <div className="flex-shrink-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A9A9A]">
              Browse by Collection
            </p>
            <h2 className="mt-1.5 text-[28px] font-extrabold leading-[1.06] tracking-tight text-white xl:text-[32px]">
              Shop by
              <br />
              <span className="text-[#ED101C]">Category</span>
            </h2>
            <span
              aria-hidden="true"
              className="mt-3 block h-[2px] w-9 bg-[#ED101C]"
            />
          </div>

          {/* Center 6 Circular Category Thumbnails */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex flex-1 items-center justify-center gap-5 xl:gap-8"
          >
            {categories.map((cat, idx) => {
              const isActive = activeSlug === cat.slug;
              const isTrending = cat.slug === "trending";
              const isNew = cat.slug === "new-arrivals";

              return (
                <motion.button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(cat.slug)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: idx * 0.04,
                    type: "spring",
                    stiffness: 380,
                    damping: 26,
                  }}
                  className="group flex flex-col items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101C]"
                >
                  <motion.div
                    whileHover={{ y: -4, scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 450, damping: 24 }}
                    className="relative"
                  >
                    {/* Single active red ring & soft glow */}
                    {isActive ? (
                      <motion.span
                        layoutId="desktop-showcase-active-ring"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-[3.5px] rounded-full border-[2.5px] border-[#ED101C] shadow-[0_0_22px_rgba(237,16,28,0.45)]"
                      />
                    ) : null}

                    {/* Circular thumbnail */}
                    <div className="relative h-[92px] w-[92px] overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_12px_28px_rgba(0,0,0,0.55)] xl:h-[108px] xl:w-[108px]">
                      <Image
                        src={cat.image}
                        alt={cat.alt}
                        fill
                        sizes="(max-width: 1280px) 92px, 108px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Trending flame badge */}
                    {isTrending ? (
                      <span
                        aria-label="Trending"
                        className="absolute -right-0.5 top-0 z-20 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#050505] bg-[#ED101C] text-white shadow-md"
                      >
                        <Flame className="h-3.5 w-3.5 fill-white" />
                      </span>
                    ) : null}

                    {/* New badge */}
                    {isNew ? (
                      <span className="absolute -right-1 top-0 z-20 rounded-full border-2 border-[#050505] bg-[#ED101C] px-2 py-0.5 text-[9px] font-extrabold leading-none tracking-wider text-white shadow-md">
                        NEW
                      </span>
                    ) : null}
                  </motion.div>

                  {/* Rounded pill label */}
                  <span
                    className={`rounded-full px-4 py-1 text-[11px] font-bold leading-none transition-colors ${
                      isActive
                        ? "bg-[#ED101C] text-white shadow-[0_4px_14px_rgba(237,16,28,0.35)]"
                        : "border border-[#2A2A2A] bg-[#161616] text-[#EAEAEA] group-hover:border-[#ED101C]/60"
                    }`}
                  >
                    {cat.shortName}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Right Action Pill */}
          <Link
            href="/categories"
            className="flex-shrink-0 rounded-full border border-[#ED101C]/65 bg-[#0A0A0A]/85 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#ED101C] hover:bg-[#ED101C]"
          >
            All Categories →
          </Link>
        </div>
      </section>

      {/* 2. Featured Product Showcase Card */}
      <section className="bg-[#050505] py-10 xl:py-12">
        <div className="mx-auto max-w-[1440px] px-10 xl:px-14">
          <div className="relative overflow-hidden rounded-[28px] border border-[#262626] bg-[#0B0B0B] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            {/* Subtle crimson ambient glow at right edge matching reference */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-[340px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(215,25,32,0.38),transparent_68%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-4 h-[260px] w-[300px] rounded-full bg-[radial-gradient(circle_at_center,rgba(215,25,32,0.32),transparent_70%)] blur-2xl"
            />

            <div className="relative z-10 grid grid-cols-12 items-stretch">
              {/* Left Lifestyle Photo */}
              <div className="col-span-6 p-5 xl:p-6">
                <Link
                  href={`/products/${featuredProduct.handle}`}
                  className="group relative block h-full min-h-[380px] w-full overflow-hidden rounded-[20px] bg-[#141414] xl:min-h-[430px]"
                >
                  <Image
                    src={spotlightImage.url}
                    alt={spotlightImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1440px) 46vw, 660px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </Link>
              </div>

              {/* Right Content */}
              <div className="col-span-6 flex flex-col justify-center px-6 py-10 xl:px-12 xl:py-12">
                {/* Badge row */}
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ED101C] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    <Star className="h-3 w-3 fill-white" />
                    FEATURED
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B4B4B4]">
                    Spotlight Essential
                  </span>
                </div>

                {/* Title */}
                <h2 className="mt-5 text-[34px] font-extrabold leading-[1.12] tracking-tight text-white xl:text-[42px]">
                  {featuredProduct.title}
                </h2>

                {/* Price row */}
                <div className="mt-5 flex flex-wrap items-center gap-3.5">
                  <span className="text-[32px] font-extrabold leading-none text-[#ED101C] xl:text-[38px]">
                    {formatINR(featuredProduct.price)}
                  </span>
                  {featuredProduct.compareAtPrice ? (
                    <span className="text-lg font-medium text-[#7A7A7A] line-through">
                      {formatINR(featuredProduct.compareAtPrice)}
                    </span>
                  ) : null}
                  {discountPct ? (
                    <span className="rounded-full bg-[#ED101C] px-3 py-1 text-[11px] font-bold text-white">
                      Save {discountPct}%
                    </span>
                  ) : null}
                </div>

                {/* Subtitle */}
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#C2C2C2]">
                  {featuredProduct.subtitle}
                </p>

                {/* 3-Column Feature Strip */}
                <div className="mt-7 grid max-w-xl grid-cols-3 divide-x divide-[#2A2A2A]">
                  {FEATURE_HIGHLIGHTS.map(({ icon: Icon, line1, line2 }, i) => (
                    <div
                      key={line1}
                      className={`flex items-center gap-2.5 ${
                        i === 0 ? "pr-4" : i === 1 ? "px-4" : "pl-4"
                      }`}
                    >
                      <Icon
                        className="h-5 w-5 flex-shrink-0 text-[#EAEAEA]"
                        strokeWidth={1.6}
                      />
                      <span className="text-[11px] font-medium leading-tight text-[#D4D4D4]">
                        {line1}
                        <br />
                        {line2}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-8 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => addToCart(featuredProduct.id, 1)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#ED101C] px-8 text-sm font-bold text-white shadow-[0_8px_24px_rgba(237,16,28,0.42)] transition-all hover:bg-[#c80d17] hover:shadow-[0_10px_28px_rgba(237,16,28,0.55)]"
                  >
                    <ShoppingCart className="h-4 w-4" strokeWidth={2.2} />
                    <span>Add to Cart</span>
                  </button>

                  <Link
                    href={`/products/${featuredProduct.handle}`}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#404040] bg-transparent px-8 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
