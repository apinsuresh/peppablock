import React from "react";
import Link from "next/link";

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
    <footer className="border-t border-brand-border bg-brand-light-grey pb-28 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-extrabold tracking-[0.14em] text-brand-charcoal"
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-[2px] bg-brand-red"
                aria-hidden="true"
              />
              PEPPABLOCK
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-grey">
              Modern, accessible, thoughtfully selected home, kitchen, and
              lifestyle essentials designed for simpler everyday living.
            </p>
            <p className="mt-4 text-xs text-brand-grey">
              Support: hello@peppablock.in
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal">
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal">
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal">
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-brand-border pt-6 text-xs text-brand-grey sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} PEPPABLOCK. All rights reserved.</p>
          <p>Prices listed in INR (₹) · Demo storefront ready for Shopify API.</p>
        </div>
      </div>
    </footer>
  );
}
