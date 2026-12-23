import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getCategories, getProductsByCategory } from "@/services/productService";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Explore PEPPABLOCK collections: Kitchen, Storage, Home Essentials, Trending, and New Arrivals.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();
  const counts = await Promise.all(
    categories.map(async (cat) => (await getProductsByCategory(cat.slug)).length)
  );

  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
            Collections
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
            Browse by Category
          </h1>
          <p className="mt-2 max-w-xl text-sm text-brand-grey md:text-base">
            Curated everyday essentials organized for every room and routine.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 pb-16 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, idx) => (
            <Link
              key={cat.slug}
              href={cat.slug === "all" ? "/shop" : `/categories/${cat.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-white transition-colors hover:border-brand-charcoal"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-light-grey">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-brand-charcoal group-hover:text-brand-red">
                    {cat.name}
                  </h2>
                  <span className="text-xs font-medium text-brand-grey">
                    {counts[idx]} items
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-brand-grey">
                  {cat.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red">
                  Explore collection
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
