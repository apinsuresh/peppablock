"use client";

import React from "react";
import Link from "next/link";
import {
  ChevronRight,
  FileText,
  Heart,
  HelpCircle,
  Package,
  RotateCcw,
  ShoppingBag,
  Truck,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/services/cartService";

export default function AccountPage() {
  const { cartCount, cartSubtotal, wishlistCount, isHydrated } = useStore();

  const quickStats = [
    {
      href: "/wishlist",
      icon: Heart,
      label: "Wishlist",
      value: isHydrated ? `${wishlistCount} saved` : "—",
    },
    {
      href: "/cart",
      icon: ShoppingBag,
      label: "Shopping Cart",
      value: isHydrated
        ? `${cartCount} ${cartCount === 1 ? "item" : "items"} · ${formatINR(cartSubtotal)}`
        : "—",
    },
  ];

  const accountLinks = [
    {
      href: "/shipping-policy",
      icon: Truck,
      title: "Shipping Policy",
      subtitle: "Free delivery on orders above ₹499",
    },
    {
      href: "/return-policy",
      icon: RotateCcw,
      title: "Returns & Refunds",
      subtitle: "7-day easy replacement or refund",
    },
    {
      href: "/contact",
      icon: HelpCircle,
      title: "Help & Support",
      subtitle: "hello@peppablock.in · Mon–Sat",
    },
    {
      href: "/privacy-policy",
      icon: FileText,
      title: "Privacy & Terms",
      subtitle: "How we protect your data",
    },
  ];

  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-3xl px-4 py-8 md:px-6 md:py-12">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-white text-brand-charcoal">
              <User className="h-6 w-6" strokeWidth={1.8} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
                Account
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight text-brand-charcoal">
                Welcome to PEPPABLOCK
              </h1>
              <p className="text-xs text-brand-grey md:text-sm">
                Manage your saved items, cart, and order preferences.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 pb-28 md:px-6 md:pb-16">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {quickStats.map(({ href, icon: Icon, label, value }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center justify-between rounded-2xl border border-brand-border bg-brand-white p-4 transition-colors hover:border-brand-charcoal"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-light-grey text-brand-red">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-charcoal">{label}</p>
                  <p className="text-xs text-brand-grey">{value}</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-brand-grey" />
            </Link>
          ))}
        </div>

        {/* Orders placeholder ready for Shopify */}
        <div className="rounded-2xl border border-brand-border bg-brand-light-grey p-5">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-white text-brand-charcoal">
              <Package className="h-5 w-5" strokeWidth={1.8} />
            </div>
            <div className="flex-1">
              <h2 className="text-sm font-bold text-brand-charcoal">
                Orders & Sign In
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-brand-grey">
                Customer login and live order tracking will activate once the
                Shopify Storefront API is connected. Your cart and wishlist are
                currently saved directly on this device.
              </p>
              <Link
                href="/shop"
                className="mt-4 inline-flex rounded-full bg-brand-red px-5 py-2.5 text-xs font-bold text-brand-white transition-opacity hover:opacity-90"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>

        {/* Helpful links */}
        <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-white">
          <ul className="divide-y divide-brand-border">
            {accountLinks.map(({ href, icon: Icon, title, subtitle }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex items-center justify-between px-4 py-4 transition-colors hover:bg-brand-light-grey"
                >
                  <div className="flex items-center gap-3.5">
                    <Icon
                      className="h-5 w-5 text-brand-grey"
                      strokeWidth={1.75}
                    />
                    <div>
                      <p className="text-sm font-semibold text-brand-charcoal">
                        {title}
                      </p>
                      <p className="text-xs text-brand-grey">{subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-brand-grey" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
