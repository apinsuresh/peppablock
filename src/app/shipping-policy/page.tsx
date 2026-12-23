import React from "react";
import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/layout/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Delivery timelines, fees, and tracking details for PEPPABLOCK orders.",
};

export default function ShippingPolicyPage() {
  return (
    <PolicyPageLayout
      label="Policy"
      title="Shipping Policy"
      updatedAt="December 2026"
      sections={[
        {
          heading: "1. Dispatch Timelines",
          body: "Orders placed before 2:00 PM IST on business days are packed and dispatched within 24 hours. Orders placed on Sundays or public holidays ship the next working day.",
        },
        {
          heading: "2. Shipping Charges",
          body: "Enjoy free standard express delivery on all orders above ₹499. Orders below ₹499 incur a flat ₹49 shipping fee shown clearly at checkout.",
        },
        {
          heading: "3. Estimated Delivery",
          body: "Metro cities typically receive orders within 2–4 business days. Tier-2 and remote pin codes are generally delivered within 4–7 business days depending on courier coverage.",
        },
        {
          heading: "4. Protective Packaging",
          body: "All glass and ceramic products—including our 2-in-1 Glass Oil Dispenser and Airtight Storage Jars—are shipped inside multi-layer cushioned packaging to prevent transit breakage.",
        },
      ]}
    />
  );
}
