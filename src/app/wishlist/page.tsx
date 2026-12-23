"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { wishlistProducts, isHydrated } = useStore();

  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
            Saved Items
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
            Wishlist
          </h1>
          <p className="mt-2 text-sm text-brand-grey">
            {isHydrated
              ? `${wishlistProducts.length} saved ${
                  wishlistProducts.length === 1 ? "item" : "items"
                }`
              : "Loading saved items..."}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 pb-20 md:px-6 lg:px-8">
        {!isHydrated ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-square animate-pulse rounded-xl bg-brand-light-grey"
              />
            ))}
          </div>
        ) : wishlistProducts.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-brand-border bg-brand-light-grey px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-white text-brand-grey">
              <Heart className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-brand-charcoal">
              Your wishlist is empty
            </h2>
            <p className="mt-1.5 text-sm text-brand-grey">
              Tap the heart icon on any product in the feed or shop to save it
              for later.
            </p>
            <Link
              href="/explore"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-brand-white hover:opacity-90"
            >
              Explore Feed
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
