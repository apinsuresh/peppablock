import { CATEGORIES, FEATURED_PRODUCT_ID, MOCK_PRODUCTS } from "@/data/products";
import {
  isShopifyServerConfigured,
  shopifyStorefrontFetch,
} from "@/lib/shopify/client";
import {
  mapShopifyCollectionToCategory,
  mapShopifyProduct,
} from "@/lib/shopify/mappers";
import {
  GET_COLLECTIONS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_PRODUCT_RECOMMENDATIONS_QUERY,
  GET_PRODUCTS_QUERY,
} from "@/lib/shopify/queries";
import type {
  ShopifyCollectionNode,
  ShopifyProductNode,
} from "@/lib/shopify/types";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

export { searchProductsSync } from "@/services/productSearch";

/**
 * Fetch all published products from Shopify Storefront API.
 * Gracefully falls back to the structured local preview catalog ONLY if Shopify
 * is unconfigured, unreachable, or currently has 0 products published to the
 * `Kaayaa Headless` sales channel.
 */
export async function getAllProducts(): Promise<Product[]> {
  if (isShopifyServerConfigured()) {
    try {
      const data = await shopifyStorefrontFetch<{
        products: { edges: { node: ShopifyProductNode }[] };
      }>({
        query: GET_PRODUCTS_QUERY,
        variables: { first: 50 },
        revalidate: 60,
        tags: ["shopify-products"],
      });

      const live = data.products.edges.map(({ node }) =>
        mapShopifyProduct(node)
      );
      if (live.length > 0) {
        return live;
      }
    } catch (err) {
      console.error("[Shopify] getAllProducts fallback:", err);
    }
  }

  return MOCK_PRODUCTS;
}

export async function getCategories(): Promise<CategoryItem[]> {
  if (isShopifyServerConfigured()) {
    try {
      const data = await shopifyStorefrontFetch<{
        collections: { edges: { node: ShopifyCollectionNode }[] };
      }>({
        query: GET_COLLECTIONS_QUERY,
        variables: { first: 20 },
        revalidate: 300,
        tags: ["shopify-collections"],
      });

      const mapped = data.collections.edges
        .map(({ node }) => mapShopifyCollectionToCategory(node))
        .filter((c): c is CategoryItem => Boolean(c));

      if (mapped.length > 0) {
        // Merge live collection artwork/copy onto the standard Kaayaa nav order
        const bySlug = new Map(mapped.map((c) => [c.slug, c]));
        return CATEGORIES.map((fallback) => bySlug.get(fallback.slug) ?? fallback);
      }
    } catch (err) {
      console.error("[Shopify] getCategories fallback:", err);
    }
  }

  return CATEGORIES;
}

export async function getProductByHandle(
  handle: string
): Promise<Product | undefined> {
  if (isShopifyServerConfigured()) {
    try {
      const data = await shopifyStorefrontFetch<{
        product: ShopifyProductNode | null;
      }>({
        query: GET_PRODUCT_BY_HANDLE_QUERY,
        variables: { handle },
        revalidate: 60,
        tags: [`shopify-product-${handle}`],
      });

      if (data.product) {
        return mapShopifyProduct(data.product);
      }
    } catch (err) {
      console.error(`[Shopify] getProductByHandle(${handle}) fallback:`, err);
    }
  }

  return MOCK_PRODUCTS.find((p) => p.handle === handle);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const all = await getAllProducts();
  return all.find((p) => p.id === id);
}

export async function getFeaturedProduct(): Promise<Product> {
  const all = await getAllProducts();
  return (
    all.find((p) => p.featured) ??
    all.find((p) => p.id === FEATURED_PRODUCT_ID) ??
    all[0] ??
    MOCK_PRODUCTS[0]
  );
}

export async function getProductsByCategory(
  category: CategorySlug
): Promise<Product[]> {
  const all = await getAllProducts();
  if (category === "all") return all;
  return all.filter((p) => p.collections.includes(category));
}

export async function getTrendingProducts(): Promise<Product[]> {
  const all = await getAllProducts();
  const list = all.filter((p) => p.trending);
  return list.length > 0 ? list : all.slice(0, 4);
}

export async function getBestsellers(): Promise<Product[]> {
  const all = await getAllProducts();
  const list = all.filter((p) => p.bestseller);
  return list.length > 0 ? list : all.slice(0, 4);
}

export async function getNewArrivals(): Promise<Product[]> {
  const all = await getAllProducts();
  const list = all.filter((p) => p.newArrival);
  return list.length > 0 ? list : all.slice(0, 4);
}

export async function getRelatedProducts(
  product: Product,
  limit = 4
): Promise<Product[]> {
  if (
    isShopifyServerConfigured() &&
    product.id.startsWith("gid://shopify/Product/")
  ) {
    try {
      const data = await shopifyStorefrontFetch<{
        productRecommendations: ShopifyProductNode[] | null;
      }>({
        query: GET_PRODUCT_RECOMMENDATIONS_QUERY,
        variables: { productId: product.id },
        revalidate: 120,
      });

      if (data.productRecommendations && data.productRecommendations.length > 0) {
        return data.productRecommendations
          .map(mapShopifyProduct)
          .slice(0, limit);
      }
    } catch (err) {
      console.error("[Shopify] getRelatedProducts fallback:", err);
    }
  }

  const all = await getAllProducts();
  const sameCategory = all.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = all.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
