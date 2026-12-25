import type {
  ShopifyCollectionNode,
  ShopifyProductNode,
} from "@/lib/shopify/types";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

const FALLBACK_PRODUCT_IMAGE = "/images/promo-collection.jpg";

function toShortTitle(title: string): string {
  const parts = title.split("–")[0].split("-")[0].trim();
  return parts.length > 28 ? `${parts.slice(0, 26).trim()}…` : parts;
}

function inferCategory(node: ShopifyProductNode): Product["category"] {
  const haystack = [
    node.productType,
    node.title,
    ...node.tags,
    ...(node.collections?.edges.map((e) => e.node.handle) ?? []),
  ]
    .join(" ")
    .toLowerCase();

  if (haystack.includes("storage") || haystack.includes("jar") || haystack.includes("bin") || haystack.includes("organizer")) {
    return "storage";
  }
  if (haystack.includes("home") || haystack.includes("soap") || haystack.includes("tumbler") || haystack.includes("bath")) {
    return "home-essentials";
  }
  return "kitchen";
}

function inferCollections(node: ShopifyProductNode, primary: Product["category"]): CategorySlug[] {
  const set = new Set<CategorySlug>(["all", primary]);
  const tags = node.tags.map((t) => t.toLowerCase());
  const handles = node.collections?.edges.map((e) => e.node.handle.toLowerCase()) ?? [];

  if (tags.includes("trending") || handles.includes("trending")) set.add("trending");
  if (tags.includes("new") || tags.includes("new-arrival") || handles.includes("new-arrivals")) {
    set.add("new-arrivals");
  }
  if (tags.includes("kitchen") || handles.includes("kitchen")) set.add("kitchen");
  if (tags.includes("storage") || handles.includes("storage")) set.add("storage");
  if (tags.includes("home") || handles.includes("home-essentials")) set.add("home-essentials");

  return Array.from(set);
}

export function mapShopifyProduct(node: ShopifyProductNode): Product {
  const primaryCategory = inferCategory(node);
  const collections = inferCollections(node, primaryCategory);
  const tagsLower = node.tags.map((t) => t.toLowerCase());

  const minPrice = Number.parseFloat(node.priceRange.minVariantPrice.amount || "0");
  const minCompareAt = Number.parseFloat(
    node.compareAtPriceRange.minVariantPrice.amount || "0"
  );

  const images =
    node.images.edges.length > 0
      ? node.images.edges.map(({ node: img }) => ({
          url: img.url,
          alt: img.altText || node.title,
          width: img.width || 1024,
          height: img.height || 1024,
        }))
      : [
          {
            url: FALLBACK_PRODUCT_IMAGE,
            alt: node.title,
            width: 1024,
            height: 1024,
          },
        ];

  const variants = node.variants.edges.map(({ node: v }) => {
    const vPrice = Number.parseFloat(v.price.amount || "0");
    const vCompare = v.compareAtPrice
      ? Number.parseFloat(v.compareAtPrice.amount || "0")
      : undefined;

    return {
      id: v.id,
      label: v.title === "Default Title" ? "Standard" : v.title,
      price: Number.isFinite(vPrice) ? vPrice : minPrice,
      compareAtPrice:
        vCompare && Number.isFinite(vCompare) && vCompare > vPrice
          ? vCompare
          : undefined,
      inStock: v.availableForSale,
      sku: v.sku || node.handle.toUpperCase(),
    };
  });

  const isTrending = tagsLower.includes("trending") || collections.includes("trending");
  const isBestseller = tagsLower.includes("bestseller") || tagsLower.includes("best-seller");
  const isNew = tagsLower.includes("new") || collections.includes("new-arrivals");
  const isFeatured = tagsLower.includes("featured");

  const badge: Product["badge"] = isBestseller
    ? "BESTSELLER"
    : isNew
    ? "NEW"
    : isFeatured
    ? "FEATURED"
    : undefined;

  const cleanDesc =
    node.description?.trim() ||
    "Thoughtfully selected everyday essential from Kaayaa.";

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    shortTitle: toShortTitle(node.title),
    subtitle:
      cleanDesc.length > 110 ? `${cleanDesc.slice(0, 108).trim()}…` : cleanDesc,
    description: cleanDesc,
    price: Number.isFinite(minPrice) ? minPrice : 0,
    compareAtPrice:
      Number.isFinite(minCompareAt) && minCompareAt > minPrice
        ? minCompareAt
        : undefined,
    currency: "INR",
    category: primaryCategory,
    collections,
    images,
    badge,
    rating: 4.8,
    reviewCount: 0,
    inStock: node.availableForSale,
    featured: isFeatured,
    trending: isTrending,
    bestseller: isBestseller,
    newArrival: isNew,
    specs: [
      ...(node.productType
        ? [{ label: "Category", value: node.productType }]
        : []),
      {
        label: "Availability",
        value: node.availableForSale ? "In Stock" : "Out of Stock",
      },
      {
        label: "Currency",
        value: node.priceRange.minVariantPrice.currencyCode || "INR",
      },
    ],
    features: [
      "Direct from Kaayaa Shopify catalog",
      "Verified checkout & pricing in INR",
      "Fast pan-India shipping & 7-day returns",
    ],
    variants: variants.length > 0 ? variants : undefined,
    shippingInfo: "Free express delivery on orders above ₹499. Dispatches within 24 hours.",
    returnInfo: "7-day easy replacement or refund for damaged or unused items.",
    feedCaption:
      cleanDesc.length > 120 ? `${cleanDesc.slice(0, 118).trim()}…` : cleanDesc,
    likesCount: 0,
  };
}

export function mapShopifyCollectionToCategory(
  node: ShopifyCollectionNode
): CategoryItem | null {
  const validSlugs: CategorySlug[] = [
    "all",
    "kitchen",
    "storage",
    "home-essentials",
    "trending",
    "new-arrivals",
  ];
  const slug = node.handle.toLowerCase() as CategorySlug;
  if (!validSlugs.includes(slug)) return null;

  return {
    slug,
    name: node.title,
    shortName:
      slug === "home-essentials"
        ? "Home"
        : slug === "new-arrivals"
        ? "New"
        : node.title.split(" ")[0],
    description:
      node.description || `Explore ${node.title} essentials from Kaayaa.`,
    image: node.image?.url || FALLBACK_PRODUCT_IMAGE,
    alt: node.image?.altText || node.title,
  };
}
