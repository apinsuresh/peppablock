"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2 } from "lucide-react";
import { QuantitySelector } from "@/components/cart/QuantitySelector";
import { formatINR } from "@/services/cartService";
import type { ResolvedCartItem } from "@/types/commerce";

interface CartItemProps {
  item: ResolvedCartItem;
  onQuantityChange: (nextQty: number) => void;
  onRemove: () => void;
  onSaveForLater: () => void;
  compact?: boolean;
}

export function CartItem({
  item,
  onQuantityChange,
  onRemove,
  onSaveForLater,
  compact = false,
}: CartItemProps) {
  return (
    <li className={`flex gap-4 ${compact ? "py-4 first:pt-0" : "p-4 md:p-5"}`}>
      <Link
        href={`/products/${item.product.handle}`}
        className={`relative flex-shrink-0 overflow-hidden rounded-xl border border-brand-border bg-brand-light-grey ${
          compact ? "h-20 w-20" : "h-24 w-24 sm:h-28 sm:w-28"
        }`}
      >
        <Image
          src={item.product.images[0].url}
          alt={item.product.images[0].alt}
          fill
          sizes={compact ? "80px" : "112px"}
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/products/${item.product.handle}`}
              className={`font-semibold text-brand-charcoal transition-colors hover:text-brand-red ${
                compact
                  ? "line-clamp-2 text-sm"
                  : "line-clamp-2 text-sm md:text-base"
              }`}
            >
              {compact ? item.product.shortTitle : item.product.title}
            </Link>

            {item.variantLabel ? (
              <p className="mt-0.5 text-xs text-brand-grey">
                {item.variantLabel}
              </p>
            ) : null}

            <p className="mt-1 text-xs font-medium text-brand-grey">
              {formatINR(item.unitPrice)} each
            </p>
          </div>

          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${item.product.shortTitle} from cart`}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-brand-grey transition-colors hover:bg-brand-light-grey hover:text-brand-red"
          >
            <Trash2 className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <div className="flex items-center gap-3">
            <QuantitySelector
              quantity={item.quantity}
              onChange={onQuantityChange}
              size={compact ? "sm" : "md"}
              label={`Quantity for ${item.product.shortTitle}`}
            />

            {!compact ? (
              <button
                type="button"
                onClick={onSaveForLater}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-brand-grey transition-colors hover:bg-brand-light-grey hover:text-brand-red"
              >
                <Heart className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span className="hidden sm:inline">Save for later</span>
              </button>
            ) : null}
          </div>

          <span className="text-sm font-bold tabular-nums text-brand-charcoal md:text-base">
            {formatINR(item.lineTotal)}
          </span>
        </div>

        {!compact ? (
          <button
            type="button"
            onClick={onSaveForLater}
            className="mt-2 inline-flex w-fit items-center gap-1 text-[11px] font-medium text-brand-grey hover:text-brand-red sm:hidden"
          >
            <Heart className="h-3 w-3" strokeWidth={1.8} />
            <span>Save for later</span>
          </button>
        ) : null}
      </div>
    </li>
  );
}
