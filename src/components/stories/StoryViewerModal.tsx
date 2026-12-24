"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  ShoppingBag,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/services/cartService";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

const STORY_DURATION_MS = 4500;

interface StoryViewerModalProps {
  isOpen: boolean;
  categories: CategoryItem[];
  activeCategorySlug: CategorySlug;
  products: Product[];
  onClose: () => void;
  onCategoryChange: (slug: CategorySlug) => void;
}

export function StoryViewerModal({
  isOpen,
  categories,
  activeCategorySlug,
  products,
  onClose,
  onCategoryChange,
}: StoryViewerModalProps) {
  const { addToCart, toggleWishlist, isWishlisted, isHydrated } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const gestureRef = useRef<{
    startX: number;
    startY: number;
    active: boolean;
    didSwipe: boolean;
  }>({ startX: 0, startY: 0, active: false, didSwipe: false });

  const categoryIndex = useMemo(
    () =>
      Math.max(
        0,
        categories.findIndex((c) => c.slug === activeCategorySlug)
      ),
    [categories, activeCategorySlug]
  );

  const activeCategory = categories[categoryIndex] ?? categories[0];

  const storyProducts = useMemo(() => {
    if (!activeCategory || activeCategory.slug === "all") return products;
    const filtered = products.filter((p) =>
      p.collections.includes(activeCategory.slug)
    );
    return filtered.length > 0 ? filtered : products;
  }, [products, activeCategory]);

  // Reset to first slide whenever category changes or modal opens
  useEffect(() => {
    setSlideIdx(0);
    setIsPaused(false);
  }, [activeCategorySlug, isOpen]);

  const currentProduct = storyProducts[slideIdx] ?? storyProducts[0];

  const goNext = useCallback(() => {
    if (slideIdx < storyProducts.length - 1) {
      setSlideIdx((i) => i + 1);
      return;
    }
    if (categoryIndex < categories.length - 1) {
      onCategoryChange(categories[categoryIndex + 1].slug);
      return;
    }
    onClose();
  }, [slideIdx, storyProducts.length, categoryIndex, categories, onCategoryChange, onClose]);

  const goPrev = useCallback(() => {
    if (slideIdx > 0) {
      setSlideIdx((i) => i - 1);
      return;
    }
    if (categoryIndex > 0) {
      onCategoryChange(categories[categoryIndex - 1].slug);
      return;
    }
    setSlideIdx(0);
  }, [slideIdx, categoryIndex, categories, onCategoryChange]);

  // Auto-advance timer
  useEffect(() => {
    if (!isOpen || isPaused) return;
    const timer = window.setTimeout(goNext, STORY_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen, isPaused, slideIdx, activeCategorySlug, goNext]);

  // Lock body scroll & keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose, goNext, goPrev]);

  const saved = currentProduct && isHydrated && isWishlisted(currentProduct.id);

  return (
    <AnimatePresence>
      {isOpen && currentProduct && activeCategory ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCategory.name} stories`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-charcoal/95 md:p-6"
          onClick={onClose}
        >
          {/* Desktop Prev / Next Outer Arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous story"
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-brand-white/15 text-brand-white transition-colors hover:bg-brand-white/25 md:mr-5 md:flex"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Story Frame */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full flex-col overflow-hidden bg-brand-charcoal md:h-[min(86vh,780px)] md:w-[min(92vw,420px)] md:rounded-3xl md:shadow-2xl"
          >
            {/* Full-bleed Product Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategorySlug}-${currentProduct.id}`}
                initial={{ opacity: 0.2, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="relative flex-1 bg-brand-light-grey"
              >
                <Image
                  src={currentProduct.images[0].url}
                  alt={currentProduct.images[0].alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover"
                />

                {/* Subtle top & bottom scrims for crisp UI contrast */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Swipe & Tap Zone (Swipe Left = Next, Swipe Right = Prev, Swipe Down = Close, Tap Left/Right/Center) */}
            <div
              className="absolute inset-x-0 bottom-36 top-20 z-10 grid select-none grid-cols-3 touch-none"
              onPointerDown={(e) => {
                gestureRef.current = {
                  startX: e.clientX,
                  startY: e.clientY,
                  active: true,
                  didSwipe: false,
                };
                setIsPaused(true);
              }}
              onPointerUp={(e) => {
                const g = gestureRef.current;
                gestureRef.current.active = false;
                setIsPaused(false);
                if (!g.active) return;

                const dx = e.clientX - g.startX;
                const dy = e.clientY - g.startY;
                const absX = Math.abs(dx);
                const absY = Math.abs(dy);

                if (absX > 40 && absX > absY) {
                  gestureRef.current.didSwipe = true;
                  if (dx < 0) goNext();
                  else goPrev();
                } else if (dy > 90 && absY > absX) {
                  gestureRef.current.didSwipe = true;
                  onClose();
                }
              }}
              onPointerCancel={() => {
                gestureRef.current.active = false;
                setIsPaused(false);
              }}
              onPointerLeave={() => {
                gestureRef.current.active = false;
                setIsPaused(false);
              }}
            >
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => {
                  if (gestureRef.current.didSwipe) {
                    gestureRef.current.didSwipe = false;
                    return;
                  }
                  goPrev();
                }}
                className="h-full w-full cursor-pointer focus:outline-none"
              />
              <button
                type="button"
                aria-label={isPaused ? "Resume story" : "Pause story"}
                onClick={() => {
                  if (gestureRef.current.didSwipe) {
                    gestureRef.current.didSwipe = false;
                    return;
                  }
                  setIsPaused((p) => !p);
                }}
                className="h-full w-full cursor-pointer focus:outline-none"
              />
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => {
                  if (gestureRef.current.didSwipe) {
                    gestureRef.current.didSwipe = false;
                    return;
                  }
                  goNext();
                }}
                className="h-full w-full cursor-pointer focus:outline-none"
              />
            </div>

            {/* Top Progress Bars + Header */}
            <div className="absolute inset-x-0 top-0 z-20 px-3 pt-[max(12px,env(safe-area-inset-top))]">
              {/* Segmented Bars */}
              <div className="flex gap-1">
                {storyProducts.map((prod, idx) => (
                  <div
                    key={prod.id}
                    className="h-[2.5px] flex-1 overflow-hidden rounded-full bg-white/35"
                  >
                    {idx < slideIdx ? (
                      <div className="h-full w-full bg-white" />
                    ) : idx === slideIdx ? (
                      <motion.div
                        key={`${activeCategorySlug}-${slideIdx}-${isPaused ? "p" : "r"}`}
                        initial={{ width: "0%" }}
                        animate={{ width: isPaused ? "30%" : "100%" }}
                        transition={
                          isPaused
                            ? { duration: 0 }
                            : { duration: STORY_DURATION_MS / 1000, ease: "linear" }
                        }
                        className="h-full bg-white"
                      />
                    ) : null}
                  </div>
                ))}
              </div>

              {/* Category Row */}
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-brand-red bg-brand-white">
                    <Image
                      src={activeCategory.image}
                      alt={activeCategory.alt}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-white">
                      {activeCategory.name}
                    </p>
                    <p className="text-[11px] text-white/80">
                      {slideIdx + 1} of {storyProducts.length} · Kaayaa
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? "Play story" : "Pause story"}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15"
                  >
                    {isPaused ? (
                      <Play className="h-4 w-4 fill-white" />
                    ) : (
                      <Pause className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close stories"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Shoppable Product Card */}
            <div className="absolute inset-x-0 bottom-0 z-20 p-4 pb-[max(18px,env(safe-area-inset-bottom))]">
              <p className="mb-3 line-clamp-2 text-xs font-medium leading-relaxed text-white/90">
                {currentProduct.feedCaption}
              </p>

              <div className="flex items-center gap-3 rounded-2xl bg-brand-white p-2.5 shadow-lg">
                <Link
                  href={`/products/${currentProduct.handle}`}
                  onClick={onClose}
                  className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-brand-border bg-brand-light-grey"
                >
                  <Image
                    src={currentProduct.images[0].url}
                    alt={currentProduct.images[0].alt}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${currentProduct.handle}`}
                    onClick={onClose}
                    className="block truncate text-sm font-bold text-brand-charcoal hover:text-brand-red"
                  >
                    {currentProduct.shortTitle}
                  </Link>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="text-sm font-extrabold text-brand-charcoal">
                      {formatINR(currentProduct.price)}
                    </span>
                    {currentProduct.compareAtPrice ? (
                      <span className="text-xs text-brand-grey line-through">
                        {formatINR(currentProduct.compareAtPrice)}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(currentProduct.id)}
                    aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border text-brand-charcoal hover:border-brand-red"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        saved
                          ? "fill-brand-red text-brand-red"
                          : "text-brand-charcoal"
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(
                        currentProduct.id,
                        1,
                        undefined,
                        undefined,
                        false
                      )
                    }
                    aria-label={`Add ${currentProduct.shortTitle} to cart`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-red px-3.5 text-xs font-bold text-brand-white hover:opacity-90"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              <div className="mt-2.5 flex justify-center">
                <Link
                  href={`/products/${currentProduct.handle}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white/95 hover:text-white"
                >
                  <span>View Product Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Desktop Next Outer Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next story"
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-brand-white/15 text-brand-white transition-colors hover:bg-brand-white/25 md:ml-5 md:flex"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
