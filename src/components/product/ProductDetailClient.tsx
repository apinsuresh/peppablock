"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, initiateShopifyCheckout } from "@/services/cartService";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductImageCarousel } from "@/components/product/ProductImageCarousel";
import type { Product } from "@/types/commerce";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted, isHydrated, showToast } =
    useStore();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id
  );
  const [quantity, setQuantity] = useState(1);

  const activeVariant = product.variants?.find(
    (v) => v.id === selectedVariantId
  );
  const displayPrice = activeVariant?.price ?? product.price;
  const displayCompareAt =
    activeVariant?.compareAtPrice ?? product.compareAtPrice;
  const discountPct =
    displayCompareAt && displayCompareAt > displayPrice
      ? Math.round(((displayCompareAt - displayPrice) / displayCompareAt) * 100)
      : null;

  const saved = isHydrated && isWishlisted(product.id);

  const handleAddToCart = () => {
    void addToCart(
      product.id,
      quantity,
      activeVariant?.id,
      activeVariant?.label,
      true
    );
  };

  const handleBuyNow = async () => {
    const variantId = activeVariant?.id ?? product.variants?.[0]?.id ?? product.id;
    try {
      const res = await initiateShopifyCheckout(
        [
          {
            productId: product.id,
            variantId,
            variantLabel: activeVariant?.label,
            quantity,
          },
        ],
        [product]
      );
      if (res.mode !== "shopify" || !res.checkoutUrl) {
        throw new Error(
          res.message ||
            "Unable to start Shopify Checkout. Ensure this product is published to Kaayaa Headless."
        );
      }
      window.location.assign(res.checkoutUrl);
    } catch (err) {
      showToast(
        err instanceof Error
          ? err.message
          : "Unable to start Shopify Checkout right now."
      );
    }
  };

  const handleShare = async () => {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : `/products/${product.handle}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.title,
          text: product.subtitle,
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      showToast("Product link copied");
    } catch {
      showToast("Unable to copy link");
    }
  };

  return (
    <div className="bg-brand-white">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-brand-border bg-brand-white"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-3 text-xs text-brand-grey md:px-6 lg:px-8">
          <Link href="/" className="flex-shrink-0 hover:text-brand-red">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
          <Link
            href={`/categories/${product.category}`}
            className="flex-shrink-0 capitalize hover:text-brand-red"
          >
            {product.category.replace("-", " ")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
          <span className="truncate font-medium text-brand-charcoal">
            {product.shortTitle}
          </span>
        </div>
      </nav>

      {/* Main Product Section */}
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="relative">
              <ProductImageCarousel
                images={product.images}
                productTitle={product.title}
                priority
                controlledIndex={selectedImageIdx}
                onIndexChange={setSelectedImageIdx}
                onDoubleTapLike={() => {
                  if (!saved) toggleWishlist(product.id);
                }}
                className="border border-brand-border"
              />
              {product.badge ? (
                <span
                  className={`pointer-events-none absolute left-4 top-4 z-10 rounded px-2.5 py-1 text-[11px] font-bold tracking-wider ${
                    product.badge === "NEW"
                      ? "bg-brand-charcoal text-brand-white"
                      : "bg-brand-red text-brand-white"
                  }`}
                >
                  {product.badge}
                </span>
              ) : null}
            </div>

            {product.images.length > 1 ? (
              <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                      selectedImageIdx === idx
                        ? "border-brand-red"
                        : "border-brand-border hover:border-brand-grey"
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Purchase Panel */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <Link
                href={`/categories/${product.category}`}
                className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red"
              >
                {product.category.replace("-", " ")}
              </Link>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share product"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-border text-brand-charcoal hover:border-brand-charcoal"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>

            <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-brand-charcoal md:text-3xl">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-3 flex items-center gap-2 text-xs">
              <div className="flex items-center gap-0.5 text-brand-red">
                <Star className="h-3.5 w-3.5 fill-brand-red" />
                <span className="ml-1 font-bold text-brand-charcoal">
                  {product.rating.toFixed(1)}
                </span>
              </div>
              <span className="text-brand-grey">
                ({product.reviewCount} verified reviews)
              </span>
              <span className="text-brand-border">·</span>
              <span className="font-semibold text-brand-charcoal">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-brand-charcoal">
                {formatINR(displayPrice)}
              </span>
              {displayCompareAt ? (
                <span className="text-base text-brand-grey line-through">
                  {formatINR(displayCompareAt)}
                </span>
              ) : null}
              {discountPct ? (
                <span className="rounded bg-brand-light-grey px-2 py-0.5 text-xs font-bold text-brand-red">
                  Save {discountPct}%
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs text-brand-grey">
              Inclusive of all taxes.
            </p>

            <p className="mt-5 text-sm leading-relaxed text-brand-grey md:text-[15px]">
              {product.description}
            </p>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 ? (
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                  Option
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const active = variant.id === selectedVariantId;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? "border-brand-red bg-brand-light-grey text-brand-charcoal"
                            : "border-brand-border bg-brand-white text-brand-charcoal hover:border-brand-charcoal"
                        }`}
                      >
                        {variant.colorHex ? (
                          <span
                            className="h-3 w-3 rounded-full border border-brand-border"
                            style={{ backgroundColor: variant.colorHex }}
                            aria-hidden="true"
                          />
                        ) : null}
                        <span>{variant.label}</span>
                        <span className="text-brand-grey">
                          · {formatINR(variant.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Quantity + Actions */}
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 items-center rounded-full border border-brand-border">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-11 items-center justify-center rounded-l-full text-brand-charcoal hover:bg-brand-light-grey"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[34px] text-center text-sm font-bold text-brand-charcoal">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-full w-11 items-center justify-center rounded-r-full text-brand-charcoal hover:bg-brand-light-grey"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAddToCart}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand-red px-6 text-sm font-bold text-brand-white transition-opacity hover:opacity-90"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Cart</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={saved}
                  className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-brand-border text-brand-charcoal transition-colors hover:border-brand-red"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      saved
                        ? "fill-brand-red text-brand-red"
                        : "text-brand-charcoal"
                    }`}
                  />
                </motion.button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="h-12 w-full rounded-full bg-brand-charcoal text-sm font-bold text-brand-white transition-opacity hover:opacity-90"
              >
                Buy Now
              </button>
            </div>

            {/* Key Features */}
            <div className="mt-8 border-t border-brand-border pt-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-charcoal">
                Key Features
              </h2>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-brand-charcoal"
                  >
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Delivery & Returns */}
            <div className="mt-6 space-y-3 rounded-2xl border border-brand-border bg-brand-light-grey p-4">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red" />
                <div>
                  <p className="text-xs font-bold text-brand-charcoal">
                    Delivery
                  </p>
                  <p className="text-xs text-brand-grey">
                    {product.shippingInfo}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red" />
                <div>
                  <p className="text-xs font-bold text-brand-charcoal">
                    Returns
                  </p>
                  <p className="text-xs text-brand-grey">
                    {product.returnInfo}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red" />
                <div>
                  <p className="text-xs font-bold text-brand-charcoal">
                    Quality Guarantee
                  </p>
                  <p className="text-xs text-brand-grey">
                    Inspected and securely packed before dispatch.
                  </p>
                </div>
              </div>
            </div>

            {/* Specifications Table */}
            <div className="mt-8 border-t border-brand-border pt-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-brand-charcoal">
                Specifications
              </h2>
              <dl className="mt-3 divide-y divide-brand-border rounded-xl border border-brand-border">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-5 gap-2 px-4 py-2.5 text-xs"
                  >
                    <dt className="col-span-2 font-medium text-brand-grey">
                      {spec.label}
                    </dt>
                    <dd className="col-span-3 font-semibold text-brand-charcoal">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-brand-border bg-brand-light-grey py-12 pb-20 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between md:mb-8">
            <h2 className="text-xl font-bold tracking-tight text-brand-charcoal md:text-2xl">
              You Might Also Like
            </h2>
            <Link
              href="/shop"
              className="text-xs font-semibold text-brand-charcoal hover:text-brand-red md:text-sm"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
