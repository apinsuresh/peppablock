import { isShopifyConfigured } from "@/services/shopifyClient";
import type {
  AppliedDiscount,
  CartItem,
  CartValidationIssue,
  CartValidationResult,
  Product,
  ResolvedCartItem,
  ShopifyCheckoutPreparation,
} from "@/types/commerce";

/**
 * Cart Service & Shopify Storefront Cart API Adapter.
 *
 * Security notes:
 * - Frontend prices and discount calculations are DISPLAY ESTIMATES ONLY.
 * - Actual order totals, inventory checks, discount validation, and payments
 *   MUST always be executed by Shopify Checkout as the source of truth.
 * - Never expose private Admin or Storefront delegate tokens in client code.
 */

export const FREE_SHIPPING_THRESHOLD = 499;
export const STANDARD_SHIPPING_FEE = 49;
export const MAX_ITEM_QUANTITY = 20;

export function resolveCartItems(
  items: CartItem[],
  catalog: Product[]
): ResolvedCartItem[] {
  const byId = new Map(catalog.map((p) => [p.id, p]));
  const resolved: ResolvedCartItem[] = [];

  for (const item of items) {
    const product = byId.get(item.productId);
    if (!product) continue;

    const variant = item.variantId
      ? product.variants?.find((v) => v.id === item.variantId)
      : product.variants?.[0];

    const unitPrice = variant?.price ?? product.price;
    const safeQty = Math.max(
      1,
      Math.min(MAX_ITEM_QUANTITY, Math.floor(item.quantity || 1))
    );

    resolved.push({
      ...item,
      variantId: variant?.id ?? item.variantId,
      variantLabel: variant?.label ?? item.variantLabel,
      quantity: safeQty,
      product,
      unitPrice,
      lineTotal: unitPrice * safeQty,
    });
  }

  return resolved;
}

export function calculateSubtotal(items: ResolvedCartItem[]): number {
  return items.reduce((sum, item) => sum + item.lineTotal, 0);
}

export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Preview-only promo code estimator.
 * Shopify Checkout will re-validate all discount codes server-side.
 */
export function evaluateDiscountCode(
  rawCode: string,
  subtotal: number
): { ok: true; discount: AppliedDiscount } | { ok: false; error: string } {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { ok: false, error: "Please enter a discount code." };
  }
  if (subtotal <= 0) {
    return { ok: false, error: "Add items to your cart before applying a code." };
  }

  if (code === "WELCOME10") {
    const amount = Math.round(subtotal * 0.1);
    return {
      ok: true,
      discount: {
        code,
        label: "10% off welcome estimate",
        amount,
      },
    };
  }

  if (code === "SAVE50") {
    if (subtotal < FREE_SHIPPING_THRESHOLD) {
      return {
        ok: false,
        error: `SAVE50 requires a minimum subtotal of ${formatINR(
          FREE_SHIPPING_THRESHOLD
        )}.`,
      };
    }
    return {
      ok: true,
      discount: {
        code,
        label: "₹50 flat preview discount",
        amount: 50,
      },
    };
  }

  return {
    ok: false,
    error: `Code "${code}" was not recognized. Try WELCOME10 or SAVE50 (preview).`,
  };
}

/**
 * Validates cart items, variant IDs, quantities, and stock before checkout.
 */
export function validateCartItems(
  items: CartItem[],
  catalog: Product[]
): CartValidationResult {
  const issues: CartValidationIssue[] = [];
  const sanitizedItems: CartItem[] = [];
  const byId = new Map(catalog.map((p) => [p.id, p]));

  if (!items.length) {
    return {
      valid: false,
      issues: [{ productId: "", message: "Your cart is empty." }],
      sanitizedItems: [],
    };
  }

  for (const item of items) {
    const product = byId.get(item.productId);
    if (!product) {
      issues.push({
        productId: item.productId,
        variantId: item.variantId,
        message: "An item in your cart is no longer available.",
      });
      continue;
    }

    if (!product.inStock) {
      issues.push({
        productId: item.productId,
        variantId: item.variantId,
        message: `${product.shortTitle} is currently out of stock.`,
      });
      continue;
    }

    if (product.variants && product.variants.length > 0) {
      const matchedVariant = item.variantId
        ? product.variants.find((v) => v.id === item.variantId)
        : product.variants[0];

      if (!matchedVariant) {
        issues.push({
          productId: item.productId,
          variantId: item.variantId,
          message: `Selected option for ${product.shortTitle} is no longer valid.`,
        });
        continue;
      }

      if (!matchedVariant.inStock) {
        issues.push({
          productId: item.productId,
          variantId: matchedVariant.id,
          message: `${product.shortTitle} (${matchedVariant.label}) is out of stock.`,
        });
        continue;
      }

      const qty = Math.floor(item.quantity);
      if (!Number.isFinite(qty) || qty < 1 || qty > MAX_ITEM_QUANTITY) {
        issues.push({
          productId: item.productId,
          variantId: matchedVariant.id,
          message: `Quantity for ${product.shortTitle} must be between 1 and ${MAX_ITEM_QUANTITY}.`,
        });
        continue;
      }

      sanitizedItems.push({
        productId: product.id,
        variantId: matchedVariant.id,
        variantLabel: matchedVariant.label,
        quantity: qty,
      });
      continue;
    }

    const qty = Math.floor(item.quantity);
    if (!Number.isFinite(qty) || qty < 1 || qty > MAX_ITEM_QUANTITY) {
      issues.push({
        productId: item.productId,
        message: `Quantity for ${product.shortTitle} must be between 1 and ${MAX_ITEM_QUANTITY}.`,
      });
      continue;
    }

    sanitizedItems.push({
      productId: product.id,
      quantity: qty,
    });
  }

  return {
    valid: issues.length === 0 && sanitizedItems.length > 0,
    issues,
    sanitizedItems,
  };
}

/**
 * Prepares a Shopify Storefront Checkout handoff.
 * In mock mode (before Shopify credentials are connected), routes to `/checkout`
 * which clearly labels the preview state without collecting payment details.
 */
export async function initiateShopifyCheckout(
  items: CartItem[],
  catalog: Product[],
  discountCode?: string
): Promise<ShopifyCheckoutPreparation> {
  const validation = validateCartItems(items, catalog);
  if (!validation.valid) {
    throw new Error(
      validation.issues[0]?.message ??
        "Please review your cart items before proceeding to checkout."
    );
  }

  const lines = validation.sanitizedItems.map((item) => ({
    merchandiseId: item.variantId ?? item.productId,
    quantity: item.quantity,
  }));
  const discountCodes = discountCode ? [discountCode.trim().toUpperCase()] : [];

  if (isShopifyConfigured()) {
    // Future phase: call a server-side route (e.g. POST /api/checkout)
    // that executes Shopify's `cartCreate` mutation with private credentials
    // and returns the authoritative `checkoutUrl`.
    throw new Error(
      "Shopify credentials detected, but server-side /api/checkout route is not wired yet."
    );
  }

  // Brief delay for realistic button loading state & duplicate-submit protection
  await new Promise((resolve) => setTimeout(resolve, 450));

  return {
    mode: "mock",
    checkoutUrl: "/checkout",
    lineCount: lines.reduce((sum, l) => sum + l.quantity, 0),
    lines,
    discountCodes,
    message:
      "Cart validated. Redirecting to Shopify Checkout handoff preview.",
  };
}
