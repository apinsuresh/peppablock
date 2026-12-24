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
    <div className={`relative w-full overflow-hidden bg-brand-white md:bg-transparent ${className}`}>
      {/* Category Circles */}
      <div
        className="no-scrollbar relative z-10 mx-auto flex w-full max-w-[1440px] items-center gap-4 overflow-x-auto px-4 py-6 sm:gap-5 md:justify-between md:gap-6 md:px-10 md:py-10 lg:px-12 lg:py-12 xl:px-14"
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
              className="flex w-[76px] flex-shrink-0 flex-col items-center gap-2.5 sm:w-[92px] md:w-[120px] lg:w-[144px] xl:w-[158px]"
            >
              {/* Circle Wrapper */}
              <motion.div
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 450, damping: 24 }}
                className="relative"
              >
                {/* Single Red Active Ring & Subtle Glow */}
                {isActive ? (
                  <motion.span
                    layoutId={`${layoutIdPrefix}-single-ring`}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[3px] rounded-full border-[3px] border-[#ED101C] shadow-[0_0_16px_rgba(237,16,28,0.28)]"
                  />
                ) : null}

                {/* Main White-bordered Circular Photo */}
                <div className="relative h-[68px] w-[68px] overflow-hidden rounded-full border-[3.5px] border-brand-white bg-brand-light-grey shadow-[0_10px_24px_rgba(37,37,37,0.16)] sm:h-[82px] sm:w-[82px] md:h-[108px] md:w-[108px] lg:h-[128px] lg:w-[128px] xl:h-[142px] xl:w-[142px]">
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(max-width: 640px) 68px, (max-width: 768px) 82px, (max-width: 1280px) 128px, 142px"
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
                    : "bg-[#F0F0F0] text-[#252525] md:bg-[#1B1B1B] md:text-[#EAEAEA]"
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
