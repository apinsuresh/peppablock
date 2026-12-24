"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  BadgeCheck,
  Heart,
  Loader2,
  Play,
  Share2,
  ShoppingBag,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/services/cartService";

interface ReelItem {
  id: string;
  productId: string;
  caption: string;
  videoUrl: string;
}

const REELS_DATA: ReelItem[] = [
  {
    id: "reel-1",
    productId: "pb-oil-001",
    caption:
      "Fine mist for air fryers, drip-free pour for cooking. One bottle, zero mess.",
    videoUrl: "/videos/reel-1.mp4",
  },
  {
    id: "reel-2",
    productId: "pb-str-002",
    caption:
      "Everyday Kaayaa essentials designed for a calmer, smarter home.",
    videoUrl: "/videos/reel-2.mp4",
  },
  {
    id: "reel-3",
    productId: "pb-kit-008",
    caption:
      "Watch it in action — simple tools that upgrade your daily routine.",
    videoUrl: "/videos/reel-3.mp4",
  },
];

export default function ReelsPage() {
  const {
    catalog,
    addToCart,
    toggleWishlist,
    isWishlisted,
    isHydrated,
    showToast,
  } = useStore();

  // Auto-play WITH sound by default (navigation click from header allows unmuted autoplay in browsers)
  const [muted, setMuted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pausedId, setPausedId] = useState<string | null>(null);
  const [bufferingMap, setBufferingMap] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const reels = useMemo(() => {
    const byId = new Map(catalog.map((p) => [p.id, p]));
    return REELS_DATA.map((r) => ({
      ...r,
      product: byId.get(r.productId),
    })).filter(
      (r): r is ReelItem & { product: NonNullable<typeof r.product> } =>
        Boolean(r.product)
    );
  }, [catalog]);

  // Smooth scroll-based active reel detection (more reliable than IntersectionObserver on mobile snap feeds)
  const handleScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || el.clientHeight === 0) return;
    const nextIdx = Math.round(el.scrollTop / el.clientHeight);
    if (
      nextIdx !== activeIndex &&
      nextIdx >= 0 &&
      nextIdx < reels.length
    ) {
      setActiveIndex(nextIdx);
      setPausedId(null);
    }
  }, [activeIndex, reels.length]);

  // Play strictly the active reel, pause all others
  useEffect(() => {
    reels.forEach((reel, idx) => {
      const vid = videoRefs.current[reel.id];
      if (!vid) return;

      vid.muted = muted;

      if (idx === activeIndex && pausedId !== reel.id) {
        const playPromise = vid.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // If direct page refresh blocked unmuted autoplay, start muted
            // and automatically unmute on the user's first touch anywhere.
            vid.muted = true;
            vid.play().catch(() => {});
            const unlockAudio = () => {
              const current = videoRefs.current[reel.id];
              if (current && !muted) {
                current.muted = false;
                current.play().catch(() => {});
              }
              window.removeEventListener("pointerdown", unlockAudio);
              window.removeEventListener("keydown", unlockAudio);
            };
            window.addEventListener("pointerdown", unlockAudio, { once: true });
            window.addEventListener("keydown", unlockAudio, { once: true });
          });
        }
      } else {
        vid.pause();
      }
    });
  }, [activeIndex, muted, pausedId, reels]);

  const togglePlay = (id: string) => {
    const vid = videoRefs.current[id];
    if (!vid) return;
    if (vid.paused) {
      setPausedId(null);
      vid.muted = muted;
      vid.play().catch(() => {});
    } else {
      setPausedId(id);
      vid.pause();
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    const activeReel = reels[activeIndex];
    if (activeReel) {
      const vid = videoRefs.current[activeReel.id];
      if (vid) {
        vid.muted = nextMuted;
        if (vid.paused && pausedId !== activeReel.id) {
          vid.play().catch(() => {});
        }
      }
    }
  };

  const handleShare = async (handle: string, title: string) => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/products/${handle}`
        : `/products/${handle}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      showToast("Product link copied");
    } catch {
      showToast("Unable to share right now");
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-black text-white">
      {/* Minimal top floating bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-[max(14px,env(safe-area-inset-top))]">
        <Link
          href="/"
          aria-label="Back to Home"
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/65"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <p className="text-sm font-bold tracking-wide text-white drop-shadow">
          Reels
        </p>
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={muted ? "Unmute videos" : "Mute videos"}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/65"
        >
          {muted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Vertical snap-scrolling Reels feed */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar h-full w-full snap-y snap-mandatory overflow-y-scroll overscroll-y-contain"
      >
        {reels.map(({ id, product, caption, videoUrl }, idx) => {
          const saved = isHydrated && isWishlisted(product.id);
          const isPaused = pausedId === id;
          const isBuffering = Boolean(bufferingMap[id]);
          const shouldPreload = Math.abs(idx - activeIndex) <= 1;

          return (
            <article
              key={id}
              className="relative flex h-[100svh] w-full snap-start snap-always items-center justify-center overflow-hidden bg-[#0A0A0A]"
            >
              <video
                ref={(el) => {
                  videoRefs.current[id] = el;
                }}
                src={videoUrl}
                poster={product.images[0].url}
                loop
                muted={muted}
                playsInline
                autoPlay={idx === 0}
                preload={shouldPreload ? "auto" : "metadata"}
                onClick={() => togglePlay(id)}
                onWaiting={() =>
                  setBufferingMap((prev) => ({ ...prev, [id]: true }))
                }
                onPlaying={() =>
                  setBufferingMap((prev) => ({ ...prev, [id]: false }))
                }
                onCanPlay={() =>
                  setBufferingMap((prev) => ({ ...prev, [id]: false }))
                }
                className="h-full w-full cursor-pointer object-cover md:max-w-[460px]"
              />

              {/* Subtle buffering spinner */}
              {isBuffering && !isPaused ? (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <Loader2 className="h-9 w-9 animate-spin text-white/85" />
                </div>
              ) : null}

              {/* Paused play indicator */}
              {isPaused ? (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm">
                    <Play className="ml-0.5 h-7 w-7 fill-white text-white" />
                  </div>
                </div>
              ) : null}

              {/* Dark bottom scrim for crisp white copy */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

              {/* Right-side Instagram-style vertical actions */}
              <div className="absolute bottom-36 right-3 z-20 flex flex-col items-center gap-5 md:right-[calc(50%-214px)]">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                  className="flex flex-col items-center gap-1 text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/35 backdrop-blur-sm">
                    <Heart
                      className={`h-6 w-6 ${
                        saved ? "fill-[#E50924] text-[#E50924]" : "text-white"
                      }`}
                    />
                  </span>
                  <span className="text-[11px] font-semibold drop-shadow">
                    {product.likesCount + (saved ? 1 : 0)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShare(product.handle, product.title)}
                  aria-label={`Share ${product.shortTitle}`}
                  className="flex flex-col items-center gap-1 text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/35 backdrop-blur-sm">
                    <Share2 className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-semibold drop-shadow">
                    Share
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    addToCart(product.id, 1, undefined, undefined, false)
                  }
                  aria-label={`Add ${product.shortTitle} to cart`}
                  className="flex flex-col items-center gap-1 text-white"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E50924] shadow-[0_6px_16px_rgba(229,9,36,0.45)]">
                    <ShoppingBag className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-semibold drop-shadow">
                    Add
                  </span>
                </button>
              </div>

              {/* Bottom caption + shoppable card (clears FloatingBottomNav) */}
              <div className="absolute inset-x-0 bottom-24 z-20 mx-auto max-w-[460px] px-4 pr-16 md:bottom-8 md:pr-20">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/70 bg-[#E50924] text-[11px] font-extrabold text-white">
                    K
                  </span>
                  <span className="flex items-center gap-1 text-xs font-bold text-white drop-shadow">
                    kaayaa
                    <BadgeCheck className="h-3.5 w-3.5 fill-[#E50924] text-white" />
                  </span>
                </div>

                <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-white/95 drop-shadow">
                  {caption}
                </p>

                <Link
                  href={`/products/${product.handle}`}
                  className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/45 p-1 pr-4 backdrop-blur-md transition-colors hover:bg-black/65"
                >
                  <span className="relative h-8 w-8 overflow-hidden rounded-full bg-white">
                    <Image
                      src={product.images[0].url}
                      alt={product.images[0].alt}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </span>
                  <span className="max-w-[140px] truncate text-xs font-semibold text-white">
                    {product.shortTitle}
                  </span>
                  <span className="text-xs font-extrabold text-[#FF6B70]">
                    {formatINR(product.price)}
                  </span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
