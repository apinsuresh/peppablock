"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CartItem } from "@/components/cart/CartItem";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { CheckoutButton } from "@/components/cart/CheckoutButton";
import {
  FREE_SHIPPING_THRESHOLD,
  formatINR,
} from "@/services/cartService";

export function CartDrawer() {
  const {
    isCartDrawerOpen,
    closeCartDrawer,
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
  } = useStore();

  useEffect(() => {
    if (!isCartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCartDrawer();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCartDrawerOpen, closeCartDrawer]);

  const discountedSubtotal = Math.max(0, cartSubtotal - cartDiscountAmount);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <AnimatePresence>
      {isCartDrawerOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-[2px]"
            onClick={closeCartDrawer}
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-brand-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-brand-border px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag
                  className="h-5 w-5 text-brand-charcoal"
                  strokeWidth={1.8}
                />
                <h2 className="text-base font-semibold text-brand-charcoal">
                  Your Cart ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCartDrawer}
                className="flex h-9 w-9 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey"
                aria-label="Close cart drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free shipping meter */}
            {resolvedCart.length > 0 ? (
              <div className="border-b border-brand-border bg-brand-light-grey px-5 py-3">
                <p className="text-xs font-medium text-brand-charcoal">
                  {remainingForFreeShipping === 0 ? (
                    <span>
                      You unlocked{" "}
                      <strong className="text-brand-red">
                        free express delivery
                      </strong>
                      !
                    </span>
                  ) : (
                    <span>
                      Add <strong>{formatINR(remainingForFreeShipping)}</strong>{" "}
                      more for free express delivery
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-brand-border">
                  <motion.div
                    initial={false}
                    animate={{ width: `${progressPct}%` }}
                    className="h-full bg-brand-red"
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            ) : null}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {resolvedCart.length === 0 ? (
                <EmptyCart compact onActionClick={closeCartDrawer} />
              ) : (
                <ul className="divide-y divide-brand-border">
                  {resolvedCart.map((item) => (
                    <CartItem
                      key={`${item.productId}-${item.variantId ?? "default"}`}
                      item={item}
                      compact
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
              )}
            </div>

            {/* Footer Totals */}
            {resolvedCart.length > 0 ? (
              <div className="border-t border-brand-border bg-brand-white px-5 py-4 pb-safe">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-brand-grey">
                    <span>Subtotal</span>
                    <span className="font-medium tabular-nums text-brand-charcoal">
                      {formatINR(cartSubtotal)}
                    </span>
                  </div>
                  {cartDiscount && cartDiscountAmount > 0 ? (
                    <div className="flex justify-between text-xs font-semibold text-brand-red">
                      <span>Discount ({cartDiscount.code})</span>
                      <span className="tabular-nums">
                        −{formatINR(cartDiscountAmount)}
                      </span>
                    </div>
                  ) : null}
                  <div className="flex justify-between text-brand-grey">
                    <span>Shipping</span>
                    <span className="font-medium tabular-nums text-brand-charcoal">
                      {cartShipping === 0 ? "Free" : formatINR(cartShipping)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-brand-border pt-2 text-base font-extrabold text-brand-charcoal">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">{formatINR(cartTotal)}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <CheckoutButton onBeforeNavigate={closeCartDrawer} />
                  <Link
                    href="/cart"
                    onClick={closeCartDrawer}
                    className="w-full rounded-full border border-brand-border py-3 text-center text-sm font-medium text-brand-charcoal transition-colors hover:bg-brand-light-grey"
                  >
                    View Full Cart
                  </Link>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
