"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { initiateShopifyCheckout } from "@/services/cartService";

interface CheckoutButtonProps {
  onError?: (message: string) => void;
  onBeforeNavigate?: () => void;
  label?: string;
  className?: string;
}

export function CheckoutButton({
  onError,
  onBeforeNavigate,
  label = "PROCEED TO CHECKOUT",
  className = "",
}: CheckoutButtonProps) {
  const { cart, catalog, cartDiscount, showToast } = useStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitGuardRef = useRef(false);

  const handleCheckout = async () => {
    if (submitGuardRef.current || isSubmitting) return;
    submitGuardRef.current = true;
    setIsSubmitting(true);

    try {
      const preparation = await initiateShopifyCheckout(
        cart,
        catalog,
        cartDiscount?.code
      );
      if (preparation.mode !== "shopify" || !preparation.checkoutUrl) {
        throw new Error(
          preparation.message ||
            "Unable to initialize live Shopify Checkout. Ensure your products are published to the Kaayaa Headless sales channel."
        );
      }
      onBeforeNavigate?.();
      window.location.assign(preparation.checkoutUrl);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to start checkout right now. Please try again.";
      onError?.(message);
      showToast(message);
    } finally {
      setIsSubmitting(false);
      submitGuardRef.current = false;
    }
  };

  return (
    <button
      type="button"
      disabled={isSubmitting || cart.length === 0}
      onClick={handleCheckout}
      className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-bold tracking-wide text-brand-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {isSubmitting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Validating Cart...</span>
        </>
      ) : (
        <>
          <Lock className="h-3.5 w-3.5" strokeWidth={2.2} />
          <span>{label}</span>
          <ArrowRight className="h-4 w-4" />
        </>
      )}
    </button>
  );
}
