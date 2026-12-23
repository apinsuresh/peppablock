"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
import { MAX_ITEM_QUANTITY } from "@/services/cartService";

interface QuantitySelectorProps {
  quantity: number;
  min?: number;
  max?: number;
  onChange: (nextQuantity: number) => void;
  size?: "sm" | "md";
  disabled?: boolean;
  label?: string;
}

export function QuantitySelector({
  quantity,
  min = 1,
  max = MAX_ITEM_QUANTITY,
  onChange,
  size = "md",
  disabled = false,
  label = "Item quantity",
}: QuantitySelectorProps) {
  const buttonClass = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const textClass = size === "sm" ? "min-w-[26px] text-xs" : "min-w-[32px] text-sm";

  return (
    <div
      className="inline-flex items-center rounded-full border border-brand-border bg-brand-white"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        disabled={disabled || quantity <= min}
        onClick={() => onChange(Math.max(min, quantity - 1))}
        aria-label="Decrease quantity"
        className={`flex ${buttonClass} items-center justify-center rounded-l-full text-brand-charcoal transition-colors hover:bg-brand-light-grey disabled:cursor-not-allowed disabled:opacity-35`}
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
      <span
        className={`${textClass} text-center font-bold tabular-nums text-brand-charcoal`}
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        disabled={disabled || quantity >= max}
        onClick={() => onChange(Math.min(max, quantity + 1))}
        aria-label="Increase quantity"
        className={`flex ${buttonClass} items-center justify-center rounded-r-full text-brand-charcoal transition-colors hover:bg-brand-light-grey disabled:cursor-not-allowed disabled:opacity-35`}
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={2} />
      </button>
    </div>
  );
}
