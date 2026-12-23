import { CATEGORIES, FEATURED_PRODUCT_ID, MOCK_PRODUCTS } from "@/data/products";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

/**
 * Product Service Layer — Shopify Storefront API Ready.
 *
 * Currently backed by structured mock data. To connect Shopify later:
 * 1. Set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN in .env.local
 * 2. Replace the implementations inside these async functions with Storefront GraphQL queries
 *    mapping Shopify edges/nodes into the normalized `Product` and `CategoryItem` types.
 * 3. UI components remain completely decoupled from the data source.
 */

export async function getAllProducts(): Promise<Product[]> {
  return MOCK_PRODUCTS;
}

export async function getCategories(): Promise<CategoryItem[]> {
  return CATEGORIES;
}

export async function getProductByHandle(handle: string): Promise<Product | undefined> {
  return MOCK_PRODUCTS.find((p) => p.handle === handle);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return MOCK_PRODUCTS.find((p) => p.id === id);
}

export async function getFeaturedProduct(): Promise<Product> {
  return (
    MOCK_PRODUCTS.find((p) => p.id === FEATURED_PRODUCT_ID) ?? MOCK_PRODUCTS[0]
  );
}

export async function getProductsByCategory(
  category: CategorySlug
): Promise<Product[]> {
  if (category === "all") return MOCK_PRODUCTS;
  return MOCK_PRODUCTS.filter((p) => p.collections.includes(category));
}

export async function getTrendingProducts(): Promise<Product[]> {
  return MOCK_PRODUCTS.filter((p) => p.trending);
}

export async function getBestsellers(): Promise<Product[]> {
  return MOCK_PRODUCTS.filter((p) => p.bestseller);
}

export async function getNewArrivals(): Promise<Product[]> {
  return MOCK_PRODUCTS.filter((p) => p.newArrival);
}

export async function getRelatedProducts(
  product: Product,
  limit = 4
): Promise<Product[]> {
  const sameCategory = MOCK_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = MOCK_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function searchProductsSync(products: Product[], query: string): Product[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return products;
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(trimmed) ||
      p.shortTitle.toLowerCase().includes(trimmed) ||
      p.subtitle.toLowerCase().includes(trimmed) ||
      p.category.replace("-", " ").toLowerCase().includes(trimmed) ||
      p.collections.some((c) => c.replace("-", " ").toLowerCase().includes(trimmed))
  );
}
