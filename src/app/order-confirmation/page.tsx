import React from "react";
import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/checkout/OrderConfirmation";

export const metadata: Metadata = {
  title: "Order Confirmation",
  description: "PEPPABLOCK order confirmation screen ready for Shopify Checkout.",
};

export default function OrderConfirmationPage() {
  // Never fabricate an order number or claim confirmation before Shopify verifies payment.
  return <OrderConfirmation confirmed={false} />;
}
