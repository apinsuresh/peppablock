import { NextRequest, NextResponse } from "next/server";
import {
  isShopifyServerConfigured,
  shopifyStorefrontFetch,
} from "@/lib/shopify/client";
import { CREATE_CART_MUTATION } from "@/lib/shopify/queries";
import type { ShopifyCart, ShopifyUserError } from "@/lib/shopify/types";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isShopifyServerConfigured()) {
    return NextResponse.json(
      {
        error:
          "Shopify Storefront API credentials are missing on the server. Add SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN to .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as {
      lines?: { merchandiseId: string; quantity: number }[];
      discountCodes?: string[];
    };

    const incomingLines = body.lines ?? [];
    if (incomingLines.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty. Add items before checking out." },
        { status: 400 }
      );
    }

    const shopifyLines = incomingLines
      .filter(
        (l) =>
          typeof l.merchandiseId === "string" &&
          l.merchandiseId.startsWith("gid://shopify/ProductVariant/")
      )
      .map((l) => ({
        merchandiseId: l.merchandiseId,
        quantity: Math.max(1, Math.min(20, Math.floor(l.quantity || 1))),
      }));

    if (shopifyLines.length === 0) {
      return NextResponse.json(
        {
          error:
            "These cart items are not linked to live Shopify variants yet. Publish your products to the Kaayaa Headless sales channel in Shopify Admin, clear your cart, and re-add them.",
        },
        { status: 400 }
      );
    }

    const input: Record<string, unknown> = { lines: shopifyLines };
    if (body.discountCodes && body.discountCodes.length > 0) {
      input.discountCodes = body.discountCodes.map((c) => c.trim().toUpperCase());
    }

    const data = await shopifyStorefrontFetch<{
      cartCreate: {
        cart: ShopifyCart | null;
        userErrors: ShopifyUserError[];
      };
    }>({
      query: CREATE_CART_MUTATION,
      variables: { input },
      cache: "no-store",
    });

    const userErrors = data.cartCreate.userErrors ?? [];
    if (userErrors.length > 0 || !data.cartCreate.cart?.checkoutUrl) {
      return NextResponse.json(
        {
          error:
            userErrors.map((e) => e.message).join(" | ") ||
            "Shopify could not create a checkout session.",
          userErrors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      mode: "shopify",
      cartId: data.cartCreate.cart.id,
      checkoutUrl: data.cartCreate.cart.checkoutUrl,
      message: "Redirecting to secure Shopify Checkout.",
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to initialize Shopify Checkout";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
