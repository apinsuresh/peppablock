import React from "react";
import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/layout/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use governing the PEPPABLOCK online store.",
};

export default function TermsPage() {
  return (
    <PolicyPageLayout
      label="Legal"
      title="Terms & Conditions"
      updatedAt="December 2026"
      sections={[
        {
          heading: "1. General Use",
          body: "By browsing and using the PEPPABLOCK website, you agree to comply with these terms. All product visuals, copy, and branding remain the property of PEPPABLOCK.",
        },
        {
          heading: "2. Pricing & Availability",
          body: "All prices are listed in Indian Rupees (INR) inclusive of applicable taxes. We reserve the right to update product pricing, stock availability, and promotional offers without prior notice.",
        },
        {
          heading: "3. Preview Checkout Notice",
          body: "This storefront currently runs with mock catalog data prepared for Shopify Storefront API integration. No live financial transactions are executed on this preview site.",
        },
      ]}
    />
  );
}
