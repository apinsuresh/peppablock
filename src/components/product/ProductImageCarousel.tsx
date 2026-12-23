"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

export interface CarouselImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

interface ProductImageCarouselProps {
  images: CarouselImage[];
  productHref?: string;
  productTitle: string;
  priority?: boolean;
  onDoubleTapLike?: () => void;
  controlledIndex?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
}

export function ProductImageCarousel({
  images,
  productHref,
  productTitle,
  priority = false,
  onDoubleTapLike,
  controlledIndex,
  onIndexChange,
  className = "",
}: ProductImageCarouselProps) {
  const safeImages = images.slice(0, 10);
  const total = safeImages.length;

  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  }>({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const lastTapRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [showHeartBurst, setShowHeartBurst] = useState(false);

  const scrollToIndex = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(total - 1, index));
      el.scrollTo({
        left: clamped * el.clientWidth,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
      onIndexChange?.(clamped);
    },
    [total, onIndexChange]
  );

  // Sync active index while user swipes naturally
  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < total) {
      setActiveIndex(nextIdx);
      onIndexChange?.(nextIdx);
    }
  }, [activeIndex, total, onIndexChange]);

  // Sync when controlled index changes externally (e.g. PDP thumbnail click)
  useEffect(() => {
    if (controlledIndex === undefined || controlledIndex === activeIndex) return;
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(total - 1, controlledIndex));
    el.scrollTo({
      left: clamped * el.clientWidth,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  }, [controlledIndex, total, activeIndex]);

  // Reset if image array changes
  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [total]);

  // Desktop mouse drag support without interfering with touch scroll
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || total <= 1) return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !dragStateRef.current.isDown) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.scrollLeft - dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const snapped = Math.round(el.scrollLeft / el.clientWidth);
    scrollToIndex(snapped);
  };

  const triggerHeartBurst = () => {
    setShowHeartBurst(true);
    onDoubleTapLike?.();
    window.setTimeout(() => setShowHeartBurst(false), 750);
  };

  const handleTap = (e: React.MouseEvent) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      dragStateRef.current.moved = false;
      return;
    }
    const now = Date.now();
    if (now - lastTapRef.current < 280) {
      e.preventDefault();
      triggerHeartBurst();
    }
    lastTapRef.current = now;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    }
  };

  if (total === 0) return null;

  return (
    <div
      className={`group relative w-full select-none overflow-hidden rounded-2xl bg-brand-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E60012] ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${productTitle} images`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Horizontal Scroll-Snap Track (never blocks vertical page scroll) */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`no-scrollbar flex aspect-square w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth bg-brand-light-grey ${
          total > 1 ? "cursor-grab active:cursor-grabbing" : ""
        }`}
        style={{
          touchAction: "pan-x pan-y",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {safeImages.map((img, idx) => {
          const media = (
            <Image
              src={img.url}
              alt={img.alt}
              fill
              priority={priority && idx === 0}
              draggable={false}
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
            />
          );

          return (
            <div
              key={`${img.url}-${idx}`}
              className="relative h-full w-full flex-shrink-0 snap-center snap-always"
              aria-hidden={idx !== activeIndex}
            >
              {productHref ? (
                <Link
                  href={productHref}
                  onClick={handleTap}
                  onDoubleClick={(e) => {
                    e.preventDefault();
                    triggerHeartBurst();
                  }}
                  draggable={false}
                  className="relative block h-full w-full"
                  aria-label={`View ${productTitle} (image ${idx + 1} of ${total})`}
                >
                  {media}
                </Link>
              ) : (
                <div
                  onClick={handleTap}
                  onDoubleClick={triggerHeartBurst}
                  className="relative h-full w-full"
                >
                  {media}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Double-tap heart burst animation */}
      <AnimatePresence>
        {showHeartBurst ? (
          <motion.div
            key="heart-burst"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.2, 1], opacity: [0, 1, 1] }}
            exit={{ scale: 1.35, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
            aria-hidden="true"
          >
            <Heart className="h-24 w-24 fill-[#E60012] text-[#E60012] drop-shadow-[0_8px_24px_rgba(0,0,0,0.28)]" />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Top-right Counter Pill (e.g. 1/3) */}
      {total > 1 ? (
        <div
          aria-live="polite"
          className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold leading-none tabular-nums text-white backdrop-blur-sm"
        >
          {activeIndex + 1}/{total}
        </div>
      ) : null}

      {/* Minimal Desktop Prev/Next Arrows */}
      {total > 1 && activeIndex > 0 ? (
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          aria-label="Previous image"
          className="absolute left-2.5 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#252525] shadow-md transition-opacity hover:bg-white md:flex md:opacity-0 md:group-hover:opacity-100"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2.4} />
        </button>
      ) : null}

      {total > 1 && activeIndex < total - 1 ? (
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          aria-label="Next image"
          className="absolute right-2.5 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#252525] shadow-md transition-opacity hover:bg-white md:flex md:opacity-0 md:group-hover:opacity-100"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
        </button>
      ) : null}

      {/* Bottom-center Pagination Dots */}
      {total > 1 ? (
        <div
          className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2 py-1 backdrop-blur-[2px]"
          role="tablist"
          aria-label="Image slides"
        >
          {safeImages.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`dot-${idx}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to image ${idx + 1}`}
                onClick={() => scrollToIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  isActive ? "w-4 bg-[#E60012]" : "w-1.5 bg-white/75 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
