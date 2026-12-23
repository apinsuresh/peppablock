"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Package, Truck } from "lucide-react";

interface OrderConfirmationProps {
  /** Authoritative order number returned by Shopify after payment confirmation. */
  orderNumber?: string;
  /** True only when Shopify has confirmed the order. */
  confirmed?: boolean;
  /** Customer email or delivery summary when supplied by Shopify. */
  deliverySummary?: string;
  /** Total string formatted by Shopify (e.g., "₹1,000"). */
  totalFormatted?: string;
  /** Line count when available. */
  itemCount?: number;
}

export function OrderConfirmation({
  orderNumber,
  confirmed = false,
  deliverySummary,
  totalFormatted,
  itemCount,
}: OrderConfirmationProps) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 pb-28 md:px-6 md:py-16">
      <div className="rounded-3xl border border-brand-border bg-brand-white p-6 text-center shadow-[0_8px_28px_rgba(37,37,37,0.05)] md:p-10">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
            confirmed
              ? "bg-[#FCE8E9] text-brand-red"
              : "bg-brand-light-grey text-brand-charcoal"
          }`}
        >
          {confirmed ? (
            <CheckCircle2 className="h-8 w-8" strokeWidth={1.9} />
          ) : (
            <Clock className="h-8 w-8" strokeWidth={1.9} />
          )}
        </div>

        <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
          {confirmed ? "Order Confirmed" : "Awaiting Shopify Confirmation"}
        </p>

        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal md:text-3xl">
          {confirmed
            ? "Thank you for shopping with PEPPABLOCK."
            : "No confirmed order found yet."}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-grey">
          {confirmed
            ? "Your payment and order were confirmed by Shopify. We'll notify you as soon as your essentials dispatch."
            : "This confirmation screen displays verified order details once Shopify Checkout completes a live payment. No order has been placed in this preview storefront."}
        </p>

        {/* Details appear ONLY when supplied by Shopify */}
        {confirmed && (orderNumber || totalFormatted || deliverySummary) ? (
          <div className="mt-8 space-y-3 rounded-2xl border border-brand-border bg-brand-light-grey p-5 text-left text-sm">
            {orderNumber ? (
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-brand-grey">
                  <Package className="h-4 w-4 text-brand-red" />
                  Order number
                </span>
                <span className="font-bold text-brand-charcoal">
                  {orderNumber}
                </span>
              </div>
            ) : null}

            {itemCount ? (
              <div className="flex items-center justify-between gap-3">
                <span className="text-brand-grey">Items</span>
                <span className="font-semibold text-brand-charcoal">
                  {itemCount}
                </span>
              </div>
            ) : null}

            {totalFormatted ? (
              <div className="flex items-center justify-between gap-3 border-t border-brand-border pt-3">
                <span className="font-semibold text-brand-charcoal">Total</span>
                <span className="font-extrabold text-brand-charcoal">
                  {totalFormatted}
                </span>
              </div>
            ) : null}

            {deliverySummary ? (
              <div className="flex items-start gap-2 border-t border-brand-border pt-3 text-xs text-brand-grey">
                <Truck className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red" />
                <span>{deliverySummary}</span>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-sm font-bold text-brand-white transition-opacity hover:opacity-90"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          {!confirmed ? (
            <Link
              href="/cart"
              className="inline-flex items-center rounded-full border border-brand-charcoal px-6 py-3.5 text-sm font-semibold text-brand-charcoal transition-colors hover:bg-brand-charcoal hover:text-brand-white"
            >
              Return to Cart
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
