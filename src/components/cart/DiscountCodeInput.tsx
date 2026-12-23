"use client";

import React, { useState } from "react";
import { Tag, X } from "lucide-react";
import type { AppliedDiscount } from "@/types/commerce";

interface DiscountCodeInputProps {
  appliedDiscount: AppliedDiscount | null;
  onApply: (
    code: string
  ) => { ok: true; discount: AppliedDiscount } | { ok: false; error: string };
  onRemove: () => void;
}

export function DiscountCodeInput({
  appliedDiscount,
  onApply,
  onRemove,
}: DiscountCodeInputProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onApply(code);
    if (res.ok) {
      setError(null);
      setCode("");
    } else {
      setError(res.error);
    }
  };

  if (appliedDiscount) {
    return (
      <div className="flex items-center justify-between gap-2 rounded-xl border border-brand-border bg-brand-white px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Tag className="h-4 w-4 flex-shrink-0 text-brand-red" />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold tracking-wide text-brand-charcoal">
              {appliedDiscount.code}
            </p>
            <p className="truncate text-[11px] text-brand-grey">
              {appliedDiscount.label}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove discount code ${appliedDiscount.code}`}
          className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-brand-grey hover:bg-brand-light-grey hover:text-brand-red"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <label htmlFor="cart-discount-code" className="sr-only">
          Discount code
        </label>
        <input
          id="cart-discount-code"
          name="discountCode"
          type="text"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Discount code (e.g. WELCOME10)"
          className="min-w-0 flex-1 rounded-full border border-brand-border bg-brand-white px-4 py-2.5 text-xs text-brand-charcoal placeholder:text-brand-grey focus:border-brand-charcoal focus:outline-none md:text-sm"
        />
        <button
          type="submit"
          className="flex-shrink-0 rounded-full border border-brand-charcoal bg-brand-white px-4 py-2.5 text-xs font-semibold text-brand-charcoal transition-colors hover:bg-brand-charcoal hover:text-brand-white"
        >
          Apply
        </button>
      </form>
      {error ? (
        <p role="alert" className="mt-1.5 text-[11px] font-medium text-brand-red">
          {error}
        </p>
      ) : (
        <p className="mt-1.5 text-[11px] text-brand-grey">
          Preview codes: WELCOME10 or SAVE50 (verified by Shopify at checkout).
        </p>
      )}
    </div>
  );
}
