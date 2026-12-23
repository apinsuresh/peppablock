import React from "react";
import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/layout/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description: "Easy 7-day return, replacement, and refund rules for PEPPABLOCK.",
};

export default function ReturnPolicyPage() {
  return (
    <PolicyPageLayout
      label="Policy"
      title="Return & Refund Policy"
      updatedAt="December 2026"
      sections={[
        {
          heading: "1. 7-Day Easy Returns",
          body: "You may request a return or replacement within 7 days of delivery for any unused item in its original packaging, or immediately for any product received damaged or defective.",
        },
        {
          heading: "2. Damaged in Transit",
          body: "If a glass or ceramic item arrives broken, simply email hello@peppablock.in with your order ID and a clear photo within 48 hours of delivery. We will ship a free replacement right away.",
        },
        {
          heading: "3. Refund Timelines",
          body: "Once your returned item passes inspection, refunds are initiated to your original payment method within 3–5 business days.",
        },
      ]}
    />
  );
}
