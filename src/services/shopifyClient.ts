/**
 * Shopify Storefront API Preparation Layer (Unconnected).
 *
 * No credentials are hardcoded here. When ready to connect:
 * 1. Add SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN to environment variables.
 * 2. Implement GraphQL calls inside `shopifyFetch`.
 * 3. Swap calls in `productService.ts` and `cartService.ts`.
 */

export interface ShopifyConfig {
  storeDomain: string;
  storefrontToken: string;
  apiVersion: string;
}

export function isShopifyConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN &&
      process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN
  );
}

export async function shopifyFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  void query;
  void variables;
  throw new Error(
    "Shopify Storefront API is not connected yet. PEPPABLOCK is running on mock catalog data."
  );
}
