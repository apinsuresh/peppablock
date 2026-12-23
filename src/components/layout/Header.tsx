"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BrandWordmark } from "@/components/layout/BrandWordmark";

const DESKTOP_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/explore", label: "Explore" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlistCount, openCartDrawer, openSearch, isHydrated } =
    useStore();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-border border-t-[3px] border-t-[#1B3B2B] bg-brand-white/95 backdrop-blur-md">
      {/* Desktop subtle announcement bar */}
      <div className="hidden bg-brand-charcoal px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-brand-white md:block">
        Free Express Delivery on orders above ₹499 · Easy 7-Day Returns
      </div>

      {/* Mobile balanced 3-zone header: Search | Centered Animated Wordmark | Wishlist */}
      <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center px-3 md:hidden">
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={openSearch}
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label="Search products"
          >
            <Search className="h-[20px] w-[20px]" strokeWidth={1.8} />
          </button>
        </div>

        <Link
          href="/"
          className="flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          aria-label="Kaayaa Home"
        >
          <BrandWordmark />
        </Link>

        <div className="flex items-center justify-end gap-0.5">
          <Link
            href="/wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label={`Wishlist (${isHydrated ? wishlistCount : 0} items)`}
          >
            <Heart className="h-[20px] w-[20px]" strokeWidth={1.8} />
            {isHydrated && wishlistCount > 0 ? (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold leading-none text-brand-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label={`Open shopping cart (${isHydrated ? cartCount : 0} items)`}
          >
            <ShoppingBag className="h-[20px] w-[20px]" strokeWidth={1.8} />
            {isHydrated && cartCount > 0 ? (
              <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-brand-red ring-2 ring-brand-white" />
            ) : null}
          </button>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="mx-auto hidden h-16 max-w-7xl items-center justify-between px-6 md:flex lg:px-8">
        <Link
          href="/"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          aria-label="Kaayaa Home"
        >
          <BrandWordmark />
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-7 lg:gap-8"
        >
          {DESKTOP_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors ${
                  active
                    ? "text-brand-red"
                    : "text-brand-charcoal hover:text-brand-red"
                }`}
              >
                {link.label}
                {active ? (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-red"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Icons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label="Search products"
          >
            <Search className="h-[21px] w-[21px]" strokeWidth={1.8} />
          </button>

          <Link
            href="/wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label={`Wishlist (${isHydrated ? wishlistCount : 0} items)`}
          >
            <Heart className="h-[21px] w-[21px]" strokeWidth={1.8} />
            {isHydrated && wishlistCount > 0 ? (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold leading-none text-brand-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label={`Open shopping cart (${isHydrated ? cartCount : 0} items)`}
          >
            <ShoppingBag className="h-[21px] w-[21px]" strokeWidth={1.8} />
            {isHydrated && cartCount > 0 ? (
              <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold leading-none text-brand-white">
                {cartCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}
