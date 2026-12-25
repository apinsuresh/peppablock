import { NextRequest, NextResponse } from "next/server";
import {
  isShopifyServerConfigured,
  shopifyStorefrontFetch,
} from "@/lib/shopify/client";
import { CREATE_CART_MUTATION, GET_CART_QUERY } from "@/lib/shopify/queries";
import type { ShopifyCart, ShopifyUserError } from "@/lib/shopify/types";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!isShopifyServerConfigured()) {
    return NextResponse.json(
      { error: "Shopify is not configured." },
      { status: 503 }
    );
  }

  const cartId = req.nextUrl.searchParams.get("cartId");
  if (!cartId) {
    return NextResponse.json({ error: "cartId is required." }, { status: 400 });
  }

  try {
    const data = await shopifyStorefrontFetch<{ cart: ShopifyCart | null }>({
      query: GET_CART_QUERY,
      variables: { cartId },
      cache: "no-store",
    });

    return NextResponse.json({ cart: data.cart });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch cart";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

export async function POST(req: NextRequest) {
  if (!isShopifyServerConfigured()) {
    return NextResponse.json(
      { error: "Shopify is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json().catch(() => ({}))) as {
      lines?: { merchandiseId: string; quantity: number }[];
      discountCodes?: string[];
    };

    const lines = (body.lines ?? []).filter(
      (l) =>
        typeof l.merchandiseId === "string" &&
        l.merchandiseId.startsWith("gid://shopify/ProductVariant/") &&
        Number.isFinite(l.quantity) &&
        l.quantity >= 1
    );

    const input: Record<string, unknown> = { lines };
    if (body.discountCodes && body.discountCodes.length > 0) {
      input.discountCodes = body.discountCodes;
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
    if (userErrors.length > 0 || !data.cartCreate.cart) {
      return NextResponse.json(
        {
          error: userErrors.map((e) => e.message).join(" | ") || "Could not create cart.",
          userErrors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ cart: data.cartCreate.cart });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create cart";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
