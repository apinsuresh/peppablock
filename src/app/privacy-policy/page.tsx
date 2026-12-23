import React from "react";
import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/layout/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PEPPABLOCK handles and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      label="Legal"
      title="Privacy Policy"
      updatedAt="December 2026"
      sections={[
        {
          heading: "1. Information We Collect",
          body: "When you place an order or contact us, we may collect basic details such as your name, email address, phone number, and shipping address solely to fulfill your request.",
        },
        {
          heading: "2. Local Browser Storage",
          body: "In this storefront preview, your shopping cart and wishlist are stored locally in your browser via localStorage so they stay persistent across visits without tracking cookies.",
        },
        {
          heading: "3. Data Protection",
          body: "We never sell or rent customer information to third parties. When Shopify Checkout is connected, payment data will be processed securely through encrypted payment gateways.",
        },
      ]}
    />
  );
}
