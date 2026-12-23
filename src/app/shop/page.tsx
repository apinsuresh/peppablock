import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/shop/ShopClient";
import { getAllProducts, getCategories } from "@/services/productService";

export const metadata: Metadata = {
  title: "Shop All Essentials",
  description:
    "Browse all PEPPABLOCK home, kitchen, and storage essentials in INR.",
};

export default async function ShopPage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getAllProducts(),
  ]);

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-brand-grey">
          Loading catalog...
        </div>
      }
    >
      <ShopClient categories={categories} products={products} />
    </Suspense>
  );
}
