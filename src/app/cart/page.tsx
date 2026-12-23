"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CartItem } from "@/components/cart/CartItem";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { CheckoutButton } from "@/components/cart/CheckoutButton";
import {
  FREE_SHIPPING_THRESHOLD,
  formatINR,
} from "@/services/cartService";

export default function CartPage() {
  const {
    resolvedCart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartDiscountAmount,
    cartShipping,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    moveToWishlist,
    applyDiscountCode,
    removeDiscountCode,
    clearCart,
    isHydrated,
  } = useStore();

  const discountedSubtotal = Math.max(0, cartSubtotal - cartDiscountAmount);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const progress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div className="bg-brand-white">
      {/* Header */}
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-4 py-8 md:px-6 md:py-12 lg:px-8">
          <div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-grey transition-colors hover:text-brand-red"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Continue Shopping</span>
            </Link>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
              Shopping Cart
            </h1>
            <p className="mt-1.5 text-sm text-brand-grey">
              {isHydrated
                ? `${cartCount} ${cartCount === 1 ? "item" : "items"} in your cart`
                : "Loading your cart..."}
            </p>
          </div>

          {isHydrated && resolvedCart.length > 0 ? (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-semibold text-brand-grey underline-offset-2 transition-colors hover:text-brand-red hover:underline"
            >
              Clear Cart
            </button>
          ) : null}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 pb-48 md:px-6 lg:px-8 lg:pb-20">
        {!isHydrated ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="h-56 animate-pulse rounded-2xl bg-brand-light-grey lg:col-span-8" />
            <div className="h-72 animate-pulse rounded-2xl bg-brand-light-grey lg:col-span-4" />
          </div>
        ) : resolvedCart.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Shipping Bar + Cart Items */}
            <div className="lg:col-span-8">
              <div className="mb-4 rounded-xl border border-brand-border bg-brand-light-grey p-4">
                <p className="text-xs font-medium text-brand-charcoal">
                  {remaining === 0 ? (
                    <span>
                      You unlocked{" "}
                      <strong className="text-brand-red">
                        free express delivery
                      </strong>
                      !
                    </span>
                  ) : (
                    <span>
                      Add <strong>{formatINR(remaining)}</strong> more for free
                      express delivery
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-brand-border">
                  <div
                    className="h-full bg-brand-red transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-brand-border rounded-2xl border border-brand-border bg-brand-white">
                {resolvedCart.map((item) => (
                  <CartItem
                    key={`${item.productId}-${item.variantId ?? "default"}`}
                    item={item}
                    onQuantityChange={(nextQty) =>
                      updateCartQuantity(
                        item.productId,
                        nextQty,
                        item.variantId
                      )
                    }
                    onRemove={() =>
                      removeFromCart(item.productId, item.variantId)
                    }
                    onSaveForLater={() =>
                      moveToWishlist(item.productId, item.variantId)
                    }
                  />
                ))}
              </ul>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <OrderSummary
                  itemCount={cartCount}
                  subtotal={cartSubtotal}
                  discount={cartDiscount}
                  discountAmount={cartDiscountAmount}
                  shipping={cartShipping}
                  total={cartTotal}
                  onApplyDiscount={applyDiscountCode}
                  onRemoveDiscount={removeDiscountCode}
                />
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Mobile Sticky Checkout Bar — sits cleanly above the FloatingBottomNav */}
      {isHydrated && resolvedCart.length > 0 ? (
        <div className="fixed inset-x-0 bottom-[78px] z-40 px-3 md:hidden">
          <div className="mx-auto flex max-w-[404px] items-center gap-3 rounded-2xl border border-brand-border bg-brand-white p-3 shadow-[0_6px_24px_rgba(37,37,37,0.12)]">
            <div className="min-w-0 flex-shrink-0 pl-1">
              <p className="text-[10px] font-medium uppercase tracking-wider text-brand-grey">
                Total
              </p>
              <p className="text-base font-extrabold tabular-nums text-brand-charcoal">
                {formatINR(cartTotal)}
              </p>
            </div>
            <div className="flex-1">
              <CheckoutButton
                label="CHECKOUT"
                className="py-3 text-xs"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
