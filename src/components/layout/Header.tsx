"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Moon, Search, ShoppingBag, Sun } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useTheme } from "@/context/ThemeContext";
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
  const isHomePage = pathname === "/";
  const { cartCount, wishlistCount, openCartDrawer, openSearch, isHydrated } =
    useStore();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-brand-border border-t-[3px] border-t-[#1B3B2B] bg-brand-white/95 backdrop-blur-md ${
        isHomePage ? "md:hidden" : ""
      }`}
    >
      {/* Desktop subtle announcement bar */}
      <div className="hidden bg-brand-charcoal px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-brand-white md:block">
        Free Express Delivery on orders above ₹499 · Easy 7-Day Returns
      </div>

      {/* Mobile balanced 3-zone header: Search | Centered Animated Wordmark | Wishlist */}
      <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center px-3 md:hidden">
        <div className="flex items-center justify-start gap-0.5">
          <button
            type="button"
            onClick={openSearch}
            className="flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label="Search products"
          >
            <Search className="h-[20px] w-[20px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px] text-[#FFD166]" strokeWidth={1.9} />
            ) : (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.8} />
            )}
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

      {/* Desktop Header — Logo left, centered nav, icons right */}
      <div className="mx-auto hidden h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6 md:grid lg:h-[74px] lg:px-10 xl:px-14">
        <div className="flex items-center justify-start">
          <Link
            href="/"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            aria-label="Kaayaa Home"
          >
            <BrandWordmark />
          </Link>
        </div>

        {/* Centered Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-center gap-7 lg:gap-9 xl:gap-11"
        >
          {DESKTOP_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap text-[13px] font-semibold tracking-[0.04em] transition-colors lg:text-sm ${
                  active
                    ? "text-brand-red"
                    : "text-brand-charcoal hover:text-brand-red"
                }`}
              >
                {link.label}
                {active ? (
                  <span
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-brand-red"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Right Desktop Action Icons */}
        <div className="flex items-center justify-end gap-1.5 lg:gap-2">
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
