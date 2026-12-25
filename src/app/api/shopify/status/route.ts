import { NextResponse } from "next/server";
import {
  getShopifyConfig,
  isShopifyServerConfigured,
  shopifyStorefrontFetch,
} from "@/lib/shopify/client";
import { GET_SHOP_QUERY } from "@/lib/shopify/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const cfg = getShopifyConfig();
  if (!isShopifyServerConfigured()) {
    return NextResponse.json(
      {
        configured: false,
        connected: false,
        message: "SHOPIFY_STORE_DOMAIN or SHOPIFY_STOREFRONT_ACCESS_TOKEN missing.",
      },
      { status: 200 }
    );
  }

  try {
    const data = await shopifyStorefrontFetch<{
      shop: { name: string; paymentSettings: { currencyCode: string } };
      products: { edges: { node: { id: string } }[] };
      collections: { edges: { node: { id: string; handle: string; title: string } }[] };
    }>({
      query: GET_SHOP_QUERY,
      cache: "no-store",
    });

    return NextResponse.json({
      configured: true,
      connected: true,
      domain: cfg.domain,
      apiVersion: cfg.apiVersion,
      shopName: data.shop.name,
      currency: data.shop.paymentSettings.currencyCode,
      hasPublishedProducts: data.products.edges.length > 0,
      collections: data.collections.edges.map((e) => e.node.handle),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Connection failed";
    return NextResponse.json(
      {
        configured: true,
        connected: false,
        domain: cfg.domain,
        error: message,
      },
      { status: 502 }
    );
  }
}
