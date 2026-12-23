export type CategorySlug =
  | "all"
  | "kitchen"
  | "storage"
  | "home-essentials"
  | "trending"
  | "new-arrivals";

export interface ProductVariant {
  id: string;
  label: string;
  colorHex?: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  sku: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: "INR";
  category: Exclude<CategorySlug, "all" | "trending" | "new-arrivals">;
  collections: CategorySlug[];
  images: {
    url: string;
    alt: string;
    width: number;
    height: number;
  }[];
  badge?: "NEW" | "BESTSELLER" | "FEATURED";
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured?: boolean;
  trending?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
  specs: ProductSpec[];
  features: string[];
  variants?: ProductVariant[];
  shippingInfo: string;
  returnInfo: string;
  feedCaption: string;
  likesCount: number;
}

export interface CategoryItem {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  alt: string;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  variantLabel?: string;
  quantity: number;
}

export interface ResolvedCartItem extends CartItem {
  product: Product;
  unitPrice: number;
  lineTotal: number;
}

export interface AppliedDiscount {
  code: string;
  label: string;
  amount: number;
}

export interface CartValidationIssue {
  productId: string;
  variantId?: string;
  message: string;
}

export interface CartValidationResult {
  valid: boolean;
  issues: CartValidationIssue[];
  sanitizedItems: CartItem[];
}

export interface ShopifyCheckoutPreparation {
  mode: "mock" | "shopify";
  checkoutUrl: string;
  lineCount: number;
  lines: {
    merchandiseId: string;
    quantity: number;
  }[];
  discountCodes: string[];
  message: string;
}
