import "server-only";

export class ShopifyApiError extends Error {
  status?: number;
  details?: unknown;

  constructor(message: string, status?: number, details?: unknown) {
    super(message);
    this.name = "ShopifyApiError";
    this.status = status;
    this.details = details;
  }
}

export function getShopifyConfig() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim().replace(
    /^https?:\/\//,
    ""
  );
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
  const apiVersion = process.env.SHOPIFY_API_VERSION?.trim() || "2025-01";

  return {
    domain,
    token,
    apiVersion,
    configured: Boolean(domain && token),
  };
}

export function isShopifyServerConfigured(): boolean {
  return getShopifyConfig().configured;
}

interface ShopifyFetchOptions {
  query: string;
  variables?: Record<string, unknown>;
  cache?: RequestCache;
  revalidate?: number | false;
  tags?: string[];
}

interface ShopifyGraphQLResponse<T> {
  data?: T;
  errors?: { message: string; locations?: unknown; path?: unknown }[];
}

export async function shopifyStorefrontFetch<T>({
  query,
  variables = {},
  cache,
  revalidate,
  tags,
}: ShopifyFetchOptions): Promise<T> {
  const { domain, token, apiVersion, configured } = getShopifyConfig();

  if (!configured || !domain || !token) {
    throw new ShopifyApiError(
      "Shopify Storefront API credentials are not configured on the server."
    );
  }

  const endpoint = `https://${domain}/api/${apiVersion}/graphql.json`;

  const fetchInit: RequestInit & {
    next?: { revalidate?: number | false; tags?: string[] };
  } = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
  };

  if (cache === "no-store") {
    fetchInit.cache = "no-store";
  } else if (revalidate !== undefined || tags) {
    fetchInit.next = {
      revalidate: revalidate ?? 60,
      ...(tags ? { tags } : {}),
    };
  } else {
    fetchInit.next = { revalidate: 60 };
  }

  const res = await fetch(endpoint, fetchInit);

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new ShopifyApiError(
      `Shopify API request failed (${res.status})`,
      res.status,
      errText
    );
  }

  const json = (await res.json()) as ShopifyGraphQLResponse<T>;

  if (json.errors && json.errors.length > 0) {
    throw new ShopifyApiError(
      json.errors.map((e) => e.message).join(" | "),
      res.status,
      json.errors
    );
  }

  if (!json.data) {
    throw new ShopifyApiError("Shopify API returned an empty data payload.");
  }

  return json.data;
}
