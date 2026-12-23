"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { CategoryStories } from "@/components/navigation/CategoryStories";
import { StoryViewerModal } from "@/components/stories/StoryViewerModal";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFeedCard } from "@/components/product/ProductFeedCard";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { RedSeaFlow } from "@/components/ui/RedSeaFlow";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/services/cartService";
import type { CategoryItem, CategorySlug, Product } from "@/types/commerce";

interface HomeClientProps {
  categories: CategoryItem[];
  products: Product[];
  featuredProduct: Product;
}

const BENEFITS = [
  {
    icon: Truck,
    title: "Fast Pan-India Delivery",
    desc: "Free shipping on orders above ₹499. Dispatches in 24 hours.",
  },
  {
    icon: RotateCcw,
    title: "7-Day Easy Returns",
    desc: "Simple replacement or refund on damaged or unused items.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Checked",
    desc: "Thoughtfully sourced materials built for daily use.",
  },
];

export function HomeClient({
  categories,
  products,
  featuredProduct,
}: HomeClientProps) {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>("all");
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const { addToCart } = useStore();

  const handleOpenStory = (slug: CategorySlug) => {
    setActiveCategory(slug);
    setIsStoryOpen(true);
  };

  const filteredFeed = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => p.collections.includes(activeCategory));
  }, [products, activeCategory]);

  const trending = useMemo(() => products.filter((p) => p.trending), [products]);
  const bestsellers = useMemo(
    () => products.filter((p) => p.bestseller),
    [products]
  );
  const newArrivals = useMemo(
    () => products.filter((p) => p.newArrival),
    [products]
  );

  return (
    <div className="bg-brand-white">
      {/* 1. Circular Category Stories — Top priority on mobile right under header */}
      <section
        aria-label="Quick categories"
        className="border-b border-brand-border bg-brand-white md:hidden"
      >
        <CategoryStories
          categories={categories}
          activeSlug={activeCategory}
          onSelect={handleOpenStory}
          layoutIdPrefix="home-stories-mobile"
        />
      </section>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden bg-brand-light-grey">
        <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-12 md:items-center">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="order-2 px-4 py-8 md:order-1 md:col-span-6 md:px-6 md:py-16 lg:col-span-5 lg:px-8 lg:py-24"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
              Home · Kitchen · Lifestyle
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-charcoal sm:text-4xl lg:text-5xl">
              Everyday Essentials.
              <br />
              Better Living.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-grey md:text-base">
              Discover thoughtfully selected products that make everyday living
              simpler.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-sm font-bold tracking-wide text-brand-white transition-opacity hover:opacity-90"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center justify-center rounded-full border border-brand-charcoal px-6 py-3.5 text-sm font-semibold text-brand-charcoal transition-colors hover:bg-brand-charcoal hover:text-brand-white"
              >
                Explore Feed
              </Link>
            </div>
          </motion.div>

          {/* Hero Photography */}
          <div className="relative order-1 aspect-[16/10] w-full overflow-hidden bg-brand-white md:order-2 md:col-span-6 md:aspect-[4/3] lg:col-span-7 lg:aspect-[16/10]">
            <Image
              src="/images/hero-kitchen.jpg"
              alt="Minimalist modern kitchen counter featuring PEPPABLOCK everyday essentials"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Animated Red Sea Flow Accent */}
      <RedSeaFlow variant="ribbon" />

      {/* 3. Desktop Circular Category Stories */}
      <section className="hidden border-b border-brand-border bg-brand-white md:block">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-grey">
              Browse by Collection
            </h2>
            <Link
              href="/categories"
              className="text-xs font-semibold text-brand-charcoal hover:text-brand-red"
            >
              All Categories →
            </Link>
          </div>
          <CategoryStories
            categories={categories}
            activeSlug={activeCategory}
            onSelect={handleOpenStory}
            layoutIdPrefix="home-stories-desktop"
          />
        </div>
      </section>

      {/* 4. MOBILE-FIRST SOCIAL DISCOVERY FEED (visible on mobile; filtered by story circles) */}
      <section
        aria-label="Product discovery feed"
        className="mx-auto max-w-xl md:hidden"
      >
        <div className="flex items-center justify-between border-b border-brand-border px-4 py-3">
          <h2 className="text-sm font-bold text-brand-charcoal">
            {activeCategory === "all"
              ? "Discovery Feed"
              : categories.find((c) => c.slug === activeCategory)?.name ?? "Feed"}
          </h2>
          <span className="text-xs text-brand-grey">
            {filteredFeed.length} items
          </span>
        </div>
        {filteredFeed.map((product, idx) => (
          <ProductFeedCard
            key={product.id}
            product={product}
            priority={idx === 0}
          />
        ))}
      </section>

      {/* 5. Featured Product Spotlight (Both Mobile & Desktop) */}
      <section className="border-b border-brand-border bg-brand-light-grey py-12 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:gap-12 md:px-6 lg:px-8">
          <Link
            href={`/products/${featuredProduct.handle}`}
            className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-white"
          >
            <Image
              src={featuredProduct.images[0].url}
              alt={featuredProduct.images[0].alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded bg-brand-red px-2.5 py-1 text-[11px] font-bold tracking-wider text-brand-white">
              FEATURED
            </span>
          </Link>

          <div className="max-w-lg">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
              Spotlight Essential
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-brand-charcoal md:text-4xl">
              {featuredProduct.title}
            </h2>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-extrabold text-brand-charcoal md:text-3xl">
                {formatINR(featuredProduct.price)}
              </span>
              {featuredProduct.compareAtPrice ? (
                <span className="text-base text-brand-grey line-through">
                  {formatINR(featuredProduct.compareAtPrice)}
                </span>
              ) : null}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-brand-grey md:text-base">
              {featuredProduct.subtitle}
            </p>

            <ul className="mt-5 space-y-2">
              {featuredProduct.features.slice(0, 3).map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-brand-charcoal"
                >
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-red" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => addToCart(featuredProduct.id, 1)}
                className="rounded-full bg-brand-red px-7 py-3.5 text-sm font-bold text-brand-white transition-opacity hover:opacity-90"
              >
                Add to Cart
              </button>
              <Link
                href={`/products/${featuredProduct.handle}`}
                className="rounded-full border border-brand-charcoal bg-brand-white px-7 py-3.5 text-sm font-semibold text-brand-charcoal transition-colors hover:bg-brand-charcoal hover:text-brand-white"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Desktop Trending Products Grid */}
      <section className="hidden py-16 md:block">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
                Right Now
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-brand-charcoal lg:text-3xl">
                Trending Products
              </h2>
            </div>
            <Link
              href="/categories/trending"
              className="text-sm font-semibold text-brand-charcoal hover:text-brand-red"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {trending.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bestsellers Section */}
      <section className="border-t border-brand-border py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between md:mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
                Most Loved
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-brand-charcoal md:text-3xl">
                Bestsellers
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold text-brand-charcoal hover:text-brand-red md:text-sm"
            >
              Shop All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Promotional Banner */}
      <section className="border-y border-brand-border bg-brand-light-grey">
        <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-2 md:items-center">
          <div className="px-4 py-10 md:px-8 md:py-16 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
              Curated Sets
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-charcoal md:text-3xl">
              Minimal tools for a calmer kitchen.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-grey md:text-base">
              Build your daily setup with matching glass jars, crisp white
              organizers, and durable matte charcoal essentials.
            </p>
            <Link
              href="/categories/storage"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-charcoal px-6 py-3 text-sm font-semibold text-brand-white transition-colors hover:bg-brand-red"
            >
              <span>Shop Storage</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src="/images/promo-collection.jpg"
              alt="Overhead flat-lay of PEPPABLOCK home and kitchen collection"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 9. New Arrivals */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between md:mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
                Just Landed
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-brand-charcoal md:text-3xl">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/categories/new-arrivals"
              className="text-xs font-semibold text-brand-charcoal hover:text-brand-red md:text-sm"
            >
              See All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Customer Benefits */}
      <section className="border-t border-brand-border bg-brand-light-grey py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-3 md:px-6 lg:px-8">
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-xl border border-brand-border bg-brand-white p-5"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-light-grey text-brand-red">
                <Icon className="h-5 w-5" strokeWidth={1.9} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-brand-charcoal">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-brand-grey">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Newsletter */}
      <NewsletterSection />

      {/* Instagram-style Category Story Viewer */}
      <StoryViewerModal
        isOpen={isStoryOpen}
        categories={categories}
        activeCategorySlug={activeCategory}
        products={products}
        onClose={() => setIsStoryOpen(false)}
        onCategoryChange={setActiveCategory}
      />
    </div>
  );
}
