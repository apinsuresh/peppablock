import React from "react";
import type { Metadata } from "next";
import { ExploreClient } from "@/components/explore/ExploreClient";
import { getAllProducts, getCategories } from "@/services/productService";

export const metadata: Metadata = {
  title: "Explore Discovery Feed",
  description:
    "Scroll the PEPPABLOCK social-commerce shopping feed for home, kitchen, and lifestyle essentials.",
};

export default async function ExplorePage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getAllProducts(),
  ]);

  return <ExploreClient categories={categories} products={products} />;
}
