"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { initiateShopifyCheckout } from "@/services/cartService";

export default function CheckoutPage() {
  const { cart, catalog, cartDiscount, isHydrated } = useStore();
  const [error, setError] = useState<string | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isHydrated || cart.length === 0 || startedRef.current) return;
    startedRef.current = true;

    initiateShopifyCheckout(cart, catalog, cartDiscount?.code)
      .then((res) => {
        if (res.mode === "shopify" && res.checkoutUrl) {
          window.location.assign(res.checkoutUrl);
          return;
        }
        setError(
          res.message ||
            "Shopify Checkout URL was not returned. Please try again."
        );
      })
      .catch((err) => {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to connect to Shopify Checkout right now."
        );
      });
  }, [isHydrated, cart, catalog, cartDiscount]);

  return (
    <div className="min-h-[70vh] bg-brand-white">
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-16 text-center md:py-24">
        {!isHydrated ? (
          <Loader2 className="h-8 w-8 animate-spin text-brand-red" />
        ) : cart.length === 0 ? (
          <EmptyCart />
        ) : error ? (
          <div className="w-full rounded-3xl border border-brand-border bg-brand-light-grey p-7">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-white text-brand-red">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-xl font-extrabold text-brand-charcoal">
              Unable to start checkout
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-brand-grey">
              {error}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/cart"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-red px-6 py-3 text-sm font-bold text-brand-white hover:opacity-90"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Cart</span>
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center rounded-full border border-brand-charcoal px-6 py-3 text-sm font-semibold text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-white"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <Loader2 className="mx-auto h-9 w-9 animate-spin text-brand-red" />
            <h1 className="text-xl font-extrabold text-brand-charcoal">
              Redirecting to Shopify Checkout
            </h1>
            <p className="text-sm text-brand-grey">
              Preparing your secure INR checkout session with Kaayaa…
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
