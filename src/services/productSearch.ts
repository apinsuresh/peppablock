import type { Product } from "@/types/commerce";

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
