import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { CategoryStories } from "@/components/navigation/CategoryStories";
import { getCategories, getProductsByCategory } from "@/services/productService";
import type { CategorySlug } from "@/types/commerce";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: "Category" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const products = await getProductsByCategory(slug as CategorySlug);

  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 lg:px-8">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-grey hover:text-brand-red"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Categories
          </Link>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
            {category.name}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-brand-grey md:text-base">
            {category.description}
          </p>
        </div>
      </div>

      <div className="border-b border-brand-border bg-brand-white">
        <div className="mx-auto max-w-7xl md:px-6 lg:px-8">
          <CategoryStories
            categories={categories}
            activeSlug={slug as CategorySlug}
            linkMode
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 pb-16 md:px-6 lg:px-8">
        <p className="mb-5 text-xs font-medium text-brand-grey">
          Showing {products.length} {products.length === 1 ? "product" : "products"}
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {products.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 4}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
