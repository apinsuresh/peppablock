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
  className?: string;
}

export function CategoryStories({
  categories,
  activeSlug = "all",
  onSelect,
  linkMode = false,
  className = "",
}: CategoryStoriesProps) {
  return (
    <div
      className={`no-scrollbar flex w-full gap-4 overflow-x-auto px-4 py-3 md:gap-6 md:px-0 ${className}`}
      role="tablist"
      aria-label="Product categories"
    >
      {categories.map((cat) => {
        const isActive = activeSlug === cat.slug;
        const inner = (
          <div className="flex w-[68px] flex-shrink-0 flex-col items-center gap-1.5 sm:w-[76px] md:w-[88px]">
            <motion.div
              whileTap={{ scale: 0.94 }}
              className={`relative h-[64px] w-[64px] rounded-full p-[2.5px] transition-colors sm:h-[72px] sm:w-[72px] md:h-[82px] md:w-[82px] ${
                isActive
                  ? "bg-brand-red"
                  : "bg-brand-border hover:bg-brand-grey"
              }`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-brand-white bg-brand-light-grey">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 768px) 72px, 82px"
                  className="object-cover"
                />
              </div>
            </motion.div>
            <span
              className={`max-w-full truncate text-center text-[11px] leading-tight transition-colors md:text-xs ${
                isActive
                  ? "font-semibold text-brand-red"
                  : "font-medium text-brand-charcoal"
              }`}
            >
              {cat.shortName}
            </span>
          </div>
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
