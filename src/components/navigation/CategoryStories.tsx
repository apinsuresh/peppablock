"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import type { CategoryItem, CategorySlug } from "@/types/commerce";

interface CategoryStoriesProps {
  categories: CategoryItem[];
  activeSlug?: CategorySlug;
  onSelect?: (slug: CategorySlug) => void;
  linkMode?: boolean;
  layoutIdPrefix?: string;
  className?: string;
}

export function CategoryStories({
  categories,
  activeSlug = "all",
  onSelect,
  linkMode = false,
  layoutIdPrefix = "category-story",
  className = "",
}: CategoryStoriesProps) {
  return (
    <div className={`relative w-full overflow-hidden bg-brand-white ${className}`}>
      {/* ONE continuous 100% solid bright red (#ED101C) sea-wave ribbon behind all 6 circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-[62%] overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="block h-[84px] w-full sm:h-[96px] md:h-[118px]"
        >
          <path
            d="M -40 96 C 120 26, 260 26, 400 84 C 540 142, 680 142, 820 80 C 960 18, 1100 18, 1240 82 C 1340 128, 1410 122, 1480 86"
            fill="none"
            stroke="#ED101C"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Category Circles layered ABOVE the red ribbon */}
      <div
        className="no-scrollbar relative z-10 flex w-full items-center gap-4 overflow-x-auto px-4 py-6 sm:gap-5 md:justify-between md:gap-6 md:px-6 md:py-8 lg:px-8"
        role="tablist"
        aria-label="Product categories"
      >
        {categories.map((cat, idx) => {
          const isActive = activeSlug === cat.slug;
          const isTrending = cat.slug === "trending";
          const isNew = cat.slug === "new-arrivals";

          const inner = (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: idx * 0.05,
                type: "spring",
                stiffness: 380,
                damping: 26,
              }}
              className="flex w-[76px] flex-shrink-0 flex-col items-center gap-2.5 sm:w-[92px] md:w-[116px] lg:w-[132px]"
            >
              {/* Circle Wrapper */}
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 450, damping: 24 }}
                className="relative"
              >
                {/* Double Red Active Ring & Subtle Glow */}
                {isActive ? (
                  <motion.span
                    layoutId={`${layoutIdPrefix}-double-ring`}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[5px] rounded-full border-2 border-[#ED101C] shadow-[0_0_16px_rgba(237,16,28,0.28)]"
                  />
                ) : null}

                {/* Main White-bordered Circular Photo */}
                <div
                  className={`relative h-[68px] w-[68px] overflow-hidden rounded-full border-[3.5px] bg-brand-light-grey shadow-[0_10px_24px_rgba(37,37,37,0.16)] sm:h-[82px] sm:w-[82px] md:h-[104px] md:w-[104px] lg:h-[118px] lg:w-[118px] ${
                    isActive
                      ? "border-brand-white ring-2 ring-[#ED101C]"
                      : "border-brand-white"
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(max-width: 640px) 68px, (max-width: 768px) 82px, 118px"
                    className={`object-cover transition-transform duration-300 ${
                      isActive ? "scale-105" : "scale-100"
                    }`}
                  />
                </div>

                {/* Trending Flame Badge */}
                {isTrending ? (
                  <span
                    aria-label="Trending"
                    className="absolute -right-0.5 -top-0.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-brand-white bg-[#ED101C] text-brand-white shadow-sm md:h-7 md:w-7"
                  >
                    <Flame className="h-3.5 w-3.5 fill-brand-white" />
                  </span>
                ) : null}

                {/* New Arrivals Badge */}
                {isNew ? (
                  <span className="absolute -right-1 -top-0.5 z-20 rounded-full border-2 border-brand-white bg-[#ED101C] px-1.5 py-0.5 text-[8px] font-extrabold leading-none tracking-wider text-brand-white shadow-sm md:px-2 md:text-[9px]">
                    NEW
                  </span>
                ) : null}
              </motion.div>

              {/* Rounded Pill Label */}
              <motion.span
                layout
                className={`inline-flex max-w-full items-center justify-center truncate rounded-full px-3 py-1 text-[11px] font-bold leading-none transition-colors duration-200 md:px-4 md:py-1.5 md:text-xs ${
                  isActive
                    ? "bg-[#ED101C] text-brand-white shadow-[0_4px_12px_rgba(237,16,28,0.28)]"
                    : "bg-[#F0F0F0] text-[#252525]"
                }`}
              >
                {cat.shortName}
              </motion.span>
            </motion.div>
          );

          if (linkMode || !onSelect) {
            return (
              <Link
                key={cat.slug}
                href={cat.slug === "all" ? "/shop" : `/categories/${cat.slug}`}
                className="flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101C]"
                aria-label={cat.name}
              >
                {inner}
              </Link>
            );
          }

          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(cat.slug)}
              className="flex-shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101C]"
            >
              {inner}
            </button>
          );
        })}
      </div>
    </div>
  );
}
