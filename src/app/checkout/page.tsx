"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { formatINR } from "@/services/cartService";

export default function CheckoutPreviewPage() {
  const {
    resolvedCart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartDiscountAmount,
    cartShipping,
    cartTotal,
    isHydrated,
  } = useStore();

  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-5xl px-4 py-8 md:px-6 md:py-12">
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-grey hover:text-brand-red"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Cart</span>
          </Link>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
            Mock Checkout Preview
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-brand-charcoal md:text-3xl">
            Shopify Checkout Handoff
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-brand-grey">
            Your cart has been validated. No card details are collected here and
            no real payment is processed in this frontend preview.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 pb-28 md:px-6 md:pb-16">
        {!isHydrated ? (
          <div className="h-56 animate-pulse rounded-2xl bg-brand-light-grey" />
        ) : resolvedCart.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Integration Preview */}
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-brand-border bg-brand-light-grey p-5">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-red" />
                  <div>
                    <h2 className="text-sm font-bold text-brand-charcoal">
                      Secure Shopify Redirect (Next Phase)
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-brand-grey">
                      Once Shopify Storefront API credentials are added on the
                      server, clicking{" "}
                      <strong className="text-brand-charcoal">
                        PROCEED TO CHECKOUT
                      </strong>{" "}
                      will create a Shopify cart, obtain the authoritative{" "}
                      <code className="rounded bg-brand-white px-1 py-0.5 text-[11px] text-brand-charcoal">
                        checkoutUrl
                      </code>
                      , and redirect the customer straight to Shopify Checkout.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-brand-border bg-brand-white p-4">
                  <MapPin className="h-4 w-4 text-brand-red" />
                  <h3 className="mt-2 text-xs font-bold text-brand-charcoal">
                    Delivery Address
                  </h3>
                  <p className="mt-1 text-[11px] text-brand-grey">
                    Collected securely inside Shopify Checkout.
                  </p>
                </div>
                <div className="rounded-2xl border border-brand-border bg-brand-white p-4">
                  <Truck className="h-4 w-4 text-brand-red" />
                  <h3 className="mt-2 text-xs font-bold text-brand-charcoal">
                    Shipping Options
                  </h3>
                  <p className="mt-1 text-[11px] text-brand-grey">
                    Calculated dynamically by pin code & weight.
                  </p>
                </div>
                <div className="rounded-2xl border border-brand-border bg-brand-white p-4">
                  <CreditCard className="h-4 w-4 text-brand-red" />
                  <h3 className="mt-2 text-xs font-bold text-brand-charcoal">
                    Payments & COD
                  </h3>
                  <p className="mt-1 text-[11px] text-brand-grey">
                    Prepaid & Cash on Delivery handled by Shopify.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/order-confirmation"
                  className="inline-flex items-center justify-center rounded-full bg-brand-charcoal px-6 py-3 text-xs font-bold text-brand-white transition-opacity hover:opacity-90"
                >
                  Preview Order Confirmation Screen
                </Link>
                <Link
                  href="/cart"
                  className="inline-flex items-center justify-center rounded-full border border-brand-border px-6 py-3 text-xs font-semibold text-brand-charcoal hover:border-brand-charcoal"
                >
                  Edit Cart
                </Link>
              </div>
            </div>

            {/* Right: Validated Cart Snapshot */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-brand-border bg-brand-white p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-brand-charcoal">
                    Validated Cart ({cartCount})
                  </h2>
                  <ShieldCheck className="h-4 w-4 text-brand-red" />
                </div>

                <ul className="mt-4 divide-y divide-brand-border">
                  {resolvedCart.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId ?? "default"}`}
                      className="flex items-center gap-3 py-3"
                    >
                      <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-brand-border bg-brand-light-grey">
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.images[0].alt}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-brand-charcoal">
                          {item.product.shortTitle}
                        </p>
                        <p className="text-[11px] text-brand-grey">
                          {item.variantLabel ? `${item.variantLabel} · ` : ""}
                          Qty {item.quantity}
                        </p>
                      </div>
                      <span className="text-xs font-bold tabular-nums text-brand-charcoal">
                        {formatINR(item.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 space-y-2 border-t border-brand-border pt-4 text-xs">
                  <div className="flex justify-between text-brand-grey">
                    <dt>Subtotal</dt>
                    <dd className="font-semibold text-brand-charcoal">
                      {formatINR(cartSubtotal)}
                    </dd>
                  </div>
                  {cartDiscount && cartDiscountAmount > 0 ? (
                    <div className="flex justify-between font-semibold text-brand-red">
                      <dt>Discount ({cartDiscount.code})</dt>
                      <dd>−{formatINR(cartDiscountAmount)}</dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between text-brand-grey">
                    <dt>Shipping estimate</dt>
                    <dd className="font-semibold text-brand-charcoal">
                      {cartShipping === 0 ? "Free" : formatINR(cartShipping)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-brand-border pt-2.5 text-sm font-extrabold text-brand-charcoal">
                    <dt>Estimated Total</dt>
                    <dd>{formatINR(cartTotal)}</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
