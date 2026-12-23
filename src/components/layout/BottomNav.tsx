"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Compass,
  Heart,
  Home,
  LayoutGrid,
  ShoppingBag,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/categories", label: "Categories", icon: LayoutGrid },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/cart", label: "Cart", icon: ShoppingBag },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlistCount, isHydrated } = useStore();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-brand-border bg-brand-white pb-safe md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);

          const showCartBadge = href === "/cart" && isHydrated && cartCount > 0;
          const showWishlistBadge =
            href === "/wishlist" && isHydrated && wishlistCount > 0;

          return (
            <Link
              key={href}
              href={href}
              className="relative flex h-full flex-col items-center justify-center gap-1 focus:outline-none focus-visible:bg-brand-light-grey"
              aria-current={isActive ? "page" : undefined}
              aria-label={
                showCartBadge
                  ? `${label} (${cartCount} items)`
                  : showWishlistBadge
                  ? `${label} (${wishlistCount} items)`
                  : label
              }
            >
              {isActive ? (
                <motion.span
                  layoutId="bottom-nav-indicator"
                  className="absolute top-0 h-[2px] w-8 bg-brand-red"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
              ) : null}

              <span className="relative flex items-center justify-center">
                <Icon
                  className={`h-[22px] w-[22px] transition-colors ${
                    isActive ? "text-brand-red" : "text-brand-charcoal"
                  }`}
                  strokeWidth={isActive ? 2.3 : 1.75}
                />
                {showCartBadge ? (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold leading-none text-brand-white">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                ) : null}
                {showWishlistBadge ? (
                  <span className="absolute -right-1.5 -top-1 h-2 w-2 rounded-full bg-brand-red" />
                ) : null}
              </span>

              <span
                className={`text-[10px] font-medium leading-none transition-colors ${
                  isActive ? "text-brand-red" : "text-brand-grey"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
