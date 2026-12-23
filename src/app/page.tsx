import React from "react";
import { HomeClient } from "@/components/home/HomeClient";
import {
  getAllProducts,
  getCategories,
  getFeaturedProduct,
} from "@/services/productService";

export default async function HomePage() {
  const [categories, products, featuredProduct] = await Promise.all([
    getCategories(),
    getAllProducts(),
    getFeaturedProduct(),
  ]);

  return (
    <HomeClient
      categories={categories}
      products={products}
      featuredProduct={featuredProduct}
    />
  );
}
