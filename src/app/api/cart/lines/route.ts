import { NextRequest, NextResponse } from "next/server";
import {
  isShopifyServerConfigured,
  shopifyStorefrontFetch,
} from "@/lib/shopify/client";
import {
  ADD_CART_LINES_MUTATION,
  REMOVE_CART_LINES_MUTATION,
  UPDATE_CART_LINES_MUTATION,
} from "@/lib/shopify/queries";
import type { ShopifyCart, ShopifyUserError } from "@/lib/shopify/types";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isShopifyServerConfigured()) {
    return NextResponse.json({ error: "Shopify is not configured." }, { status: 503 });
  }

  try {
    const body = (await req.json()) as {
      cartId: string;
      lines: { merchandiseId: string; quantity: number }[];
    };

    if (!body.cartId || !Array.isArray(body.lines) || body.lines.length === 0) {
      return NextResponse.json(
        { error: "cartId and lines are required." },
        { status: 400 }
      );
    }

    const data = await shopifyStorefrontFetch<{
      cartLinesAdd: { cart: ShopifyCart | null; userErrors: ShopifyUserError[] };
    }>({
      query: ADD_CART_LINES_MUTATION,
      variables: { cartId: body.cartId, lines: body.lines },
      cache: "no-store",
    });

    if (data.cartLinesAdd.userErrors.length > 0 || !data.cartLinesAdd.cart) {
      return NextResponse.json(
        {
          error:
            data.cartLinesAdd.userErrors.map((e) => e.message).join(" | ") ||
            "Could not add item to cart.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ cart: data.cartLinesAdd.cart });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to add lines";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!isShopifyServerConfigured()) {
    return NextResponse.json({ error: "Shopify is not configured." }, { status: 503 });
  }

  try {
    const body = (await req.json()) as {
      cartId: string;
      lines: { id: string; quantity: number }[];
    };

    if (!body.cartId || !Array.isArray(body.lines) || body.lines.length === 0) {
      return NextResponse.json(
        { error: "cartId and lines are required." },
        { status: 400 }
      );
    }

    const data = await shopifyStorefrontFetch<{
      cartLinesUpdate: { cart: ShopifyCart | null; userErrors: ShopifyUserError[] };
    }>({
      query: UPDATE_CART_LINES_MUTATION,
      variables: { cartId: body.cartId, lines: body.lines },
      cache: "no-store",
    });

    if (data.cartLinesUpdate.userErrors.length > 0 || !data.cartLinesUpdate.cart) {
      return NextResponse.json(
        {
          error:
            data.cartLinesUpdate.userErrors.map((e) => e.message).join(" | ") ||
            "Could not update cart line.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ cart: data.cartLinesUpdate.cart });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update lines";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isShopifyServerConfigured()) {
    return NextResponse.json({ error: "Shopify is not configured." }, { status: 503 });
  }

  try {
    const body = (await req.json()) as {
      cartId: string;
      lineIds: string[];
    };

    if (!body.cartId || !Array.isArray(body.lineIds) || body.lineIds.length === 0) {
      return NextResponse.json(
        { error: "cartId and lineIds are required." },
        { status: 400 }
      );
    }

    const data = await shopifyStorefrontFetch<{
      cartLinesRemove: { cart: ShopifyCart | null; userErrors: ShopifyUserError[] };
    }>({
      query: REMOVE_CART_LINES_MUTATION,
      variables: { cartId: body.cartId, lineIds: body.lineIds },
      cache: "no-store",
    });

    if (data.cartLinesRemove.userErrors.length > 0 || !data.cartLinesRemove.cart) {
      return NextResponse.json(
        {
          error:
            data.cartLinesRemove.userErrors.map((e) => e.message).join(" | ") ||
            "Could not remove cart line.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ cart: data.cartLinesRemove.cart });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to remove lines";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
