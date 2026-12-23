"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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
    <div
      className={`no-scrollbar flex w-full gap-4 overflow-x-auto px-4 py-3 md:gap-6 md:px-0 ${className}`}
      role="tablist"
      aria-label="Product categories"
    >
      {categories.map((cat, idx) => {
        const isActive = activeSlug === cat.slug;
        const inner = (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: idx * 0.045,
              type: "spring",
              stiffness: 380,
              damping: 28,
            }}
            className="flex w-[68px] flex-shrink-0 flex-col items-center gap-1.5 sm:w-[76px] md:w-[88px]"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 450, damping: 26 }}
              className="relative h-[64px] w-[64px] rounded-full p-[2.5px] sm:h-[72px] sm:w-[72px] md:h-[82px] md:w-[82px]"
            >
              {/* Subtle inactive grey ring */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-brand-border transition-colors duration-200 hover:bg-brand-grey"
              />

              {/* Animated sliding red active ring */}
              {isActive ? (
                <>
                  <motion.span
                    layoutId={`${layoutIdPrefix}-ring`}
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-brand-red"
                    aria-hidden="true"
                  />
                  {/* Delicate breathing outer halo */}
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      scale: [1, 1.12, 1],
                      opacity: [0.35, 0, 0.35],
                    }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute -inset-[2px] rounded-full border border-brand-red"
                  />
                </>
              ) : null}

              {/* Circular image */}
              <div className="relative z-10 h-full w-full overflow-hidden rounded-full border-2 border-brand-white bg-brand-light-grey">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 768px) 72px, 82px"
                  className={`object-cover transition-transform duration-300 ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />
              </div>
            </motion.div>

            {/* Label + active indicator dot */}
            <div className="flex flex-col items-center gap-0.5">
              <span
                className={`max-w-full truncate text-center text-[11px] leading-tight transition-colors duration-200 md:text-xs ${
                  isActive
                    ? "font-semibold text-brand-red"
                    : "font-medium text-brand-charcoal"
                }`}
              >
                {cat.shortName}
              </span>
              {isActive ? (
                <motion.span
                  layoutId={`${layoutIdPrefix}-dot`}
                  transition={{ type: "spring", stiffness: 500, damping: 34 }}
                  className="h-1 w-1 rounded-full bg-brand-red"
                  aria-hidden="true"
                />
              ) : (
                <span className="h-1 w-1" aria-hidden="true" />
              )}
            </div>
          </motion.div>
        );

        if (linkMode || !onSelect) {
          return (
            <Link
              key={cat.slug}
              href={cat.slug === "all" ? "/shop" : `/categories/${cat.slug}`}
              className="flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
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
            className="flex-shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            {inner}
          </button>
        );
      })}
    </div>
  );
}
