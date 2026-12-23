import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

interface EmptyCartProps {
  onActionClick?: () => void;
  compact?: boolean;
}

export function EmptyCart({ onActionClick, compact = false }: EmptyCartProps) {
  return (
    <div
      className={`mx-auto flex max-w-md flex-col items-center justify-center text-center ${
        compact
          ? "h-full px-4 py-10"
          : "rounded-2xl border border-brand-border bg-brand-light-grey px-6 py-16"
      }`}
    >
      {/* Minimal clean SVG bag illustration */}
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-brand-border bg-brand-white">
        <ShoppingBag className="h-8 w-8 text-brand-grey" strokeWidth={1.5} />
        <span
          className="absolute right-4 top-4 h-2.5 w-2.5 rounded-[2px] bg-brand-red"
          aria-hidden="true"
        />
      </div>

      <h2 className="mt-5 text-lg font-bold tracking-tight text-brand-charcoal">
        Your cart is empty
      </h2>
      <p className="mt-1.5 max-w-[260px] text-sm leading-relaxed text-brand-grey">
        Discover thoughtfully selected kitchen, storage, and home essentials for
        everyday living.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        <Link
          href="/shop"
          onClick={onActionClick}
          className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-bold text-brand-white transition-opacity hover:opacity-90"
        >
          <span>SHOP NOW</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        {!compact ? (
          <Link
            href="/explore"
            onClick={onActionClick}
            className="inline-flex items-center rounded-full border border-brand-charcoal bg-brand-white px-5 py-3 text-sm font-semibold text-brand-charcoal transition-colors hover:bg-brand-charcoal hover:text-brand-white"
          >
            Explore Feed
          </Link>
        ) : null}
      </div>
    </div>
  );
}
