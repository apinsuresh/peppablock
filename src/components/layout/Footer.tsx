import React from "react";
import Link from "next/link";
import { BrandWordmark } from "@/components/layout/BrandWordmark";

const SHOP_LINKS = [
  { href: "/shop", label: "All Products" },
  { href: "/categories/kitchen", label: "Kitchen" },
  { href: "/categories/storage", label: "Storage" },
  { href: "/categories/home-essentials", label: "Home Essentials" },
  { href: "/categories/trending", label: "Trending" },
  { href: "/categories/new-arrivals", label: "New Arrivals" },
];

const BRAND_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/explore", label: "Explore Feed" },
  { href: "/contact", label: "Contact Us" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/cart", label: "Shopping Cart" },
];

const POLICY_LINKS = [
  { href: "/shipping-policy", label: "Shipping Policy" },
  { href: "/return-policy", label: "Return & Refund Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-light-grey pb-28 md:border-[#1F1F1F] md:bg-[#050505] md:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 py-12 md:px-10 md:py-16 lg:px-12 xl:px-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="Kaayaa Home"
            >
              <BrandWordmark />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-grey md:text-[#9A9A9A]">
              Modern, accessible, thoughtfully selected home, kitchen, and
              lifestyle essentials designed for simpler everyday living.
            </p>
            <p className="mt-4 text-xs text-brand-grey md:text-[#7A7A7A]">
              Support: hello@kaayaa.in
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal md:text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SHOP_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-grey transition-colors hover:text-brand-red"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal md:text-white">
              Brand
            </h3>
            <ul className="mt-4 space-y-2.5">
              {BRAND_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-grey transition-colors hover:text-brand-red"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal md:text-white">
              Policies
            </h3>
            <ul className="mt-4 space-y-2.5">
              {POLICY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-grey transition-colors hover:text-brand-red"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-brand-border pt-6 text-xs text-brand-grey sm:flex-row sm:items-center md:border-[#1F1F1F] md:text-[#7A7A7A]">
          <p>© {new Date().getFullYear()} Kaayaa. All rights reserved.</p>
          <p>Prices listed in INR (₹) · Demo storefront ready for Shopify API.</p>
        </div>
      </div>
    </footer>
  );
}
