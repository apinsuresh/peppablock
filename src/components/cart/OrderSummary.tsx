"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { DiscountCodeInput } from "@/components/cart/DiscountCodeInput";
import { CheckoutButton } from "@/components/cart/CheckoutButton";
import {
  FREE_SHIPPING_THRESHOLD,
  formatINR,
} from "@/services/cartService";
import type { AppliedDiscount } from "@/types/commerce";

interface OrderSummaryProps {
  itemCount: number;
  subtotal: number;
  discount: AppliedDiscount | null;
  discountAmount: number;
  shipping: number;
  total: number;
  onApplyDiscount: (
    code: string
  ) => { ok: true; discount: AppliedDiscount } | { ok: false; error: string };
  onRemoveDiscount: () => void;
}

export function OrderSummary({
  itemCount,
  subtotal,
  discount,
  discountAmount,
  shipping,
  total,
  onApplyDiscount,
  onRemoveDiscount,
}: OrderSummaryProps) {
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  return (
    <div className="rounded-2xl border border-brand-border bg-brand-light-grey p-5 md:p-6">
      <h2 className="text-base font-extrabold tracking-tight text-brand-charcoal">
        Order Summary
      </h2>

      {/* Discount Code */}
      <div className="mt-4">
        <DiscountCodeInput
          appliedDiscount={discount}
          onApply={onApplyDiscount}
          onRemove={onRemoveDiscount}
        />
      </div>

      {/* Totals */}
      <dl className="mt-5 space-y-2.5 border-t border-brand-border pt-4 text-sm">
        <div className="flex justify-between text-brand-grey">
          <dt>
            Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
          </dt>
          <dd className="font-semibold tabular-nums text-brand-charcoal">
            {formatINR(subtotal)}
          </dd>
        </div>

        {discount && discountAmount > 0 ? (
          <div className="flex justify-between text-brand-charcoal">
            <dt className="flex items-center gap-1.5 text-xs font-semibold text-brand-red">
              Discount ({discount.code})
            </dt>
            <dd className="font-semibold tabular-nums text-brand-red">
              −{formatINR(discountAmount)}
            </dd>
          </div>
        ) : null}

        <div className="flex justify-between text-brand-grey">
          <dt>Shipping estimate</dt>
          <dd className="font-semibold tabular-nums text-brand-charcoal">
            {shipping === 0 ? "Free" : formatINR(shipping)}
          </dd>
        </div>

        <div className="flex justify-between border-t border-brand-border pt-3 text-base font-extrabold text-brand-charcoal">
          <dt>Estimated Total</dt>
          <dd className="tabular-nums">{formatINR(total)}</dd>
        </div>
      </dl>

      <p className="mt-1.5 text-[11px] text-brand-grey">
        Taxes included. Final total verified at Shopify Checkout.
      </p>

      {checkoutError ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-brand-red/30 bg-brand-white px-3.5 py-2.5 text-xs font-medium text-brand-red"
        >
          {checkoutError}
        </div>
      ) : null}

      <div className="mt-5">
        <CheckoutButton onError={setCheckoutError} />
      </div>

      <Link
        href="/shop"
        className="mt-3 block w-full rounded-full border border-brand-border bg-brand-white py-3 text-center text-xs font-semibold text-brand-charcoal transition-colors hover:border-brand-charcoal"
      >
        Continue Shopping
      </Link>

      {/* Reassurance strip */}
      <div className="mt-5 space-y-2 border-t border-brand-border pt-4 text-[11px] text-brand-grey">
        <div className="flex items-center gap-2">
          <Truck className="h-3.5 w-3.5 flex-shrink-0 text-brand-red" />
          <span>Free shipping above {formatINR(FREE_SHIPPING_THRESHOLD)}</span>
        </div>
        <div className="flex items-center gap-2">
          <RotateCcw className="h-3.5 w-3.5 flex-shrink-0 text-brand-red" />
          <span>7-day easy returns & replacements</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0 text-brand-red" />
          <span>COD & prepaid options via Shopify Checkout</span>
        </div>
      </div>
    </div>
  );
}
