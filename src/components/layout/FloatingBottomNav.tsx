"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Compass, Heart, Home, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account", label: "Account", icon: User },
  { href: "/cart", label: "Cart", icon: ShoppingBag },
];

export function FloatingBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, isHydrated } = useStore();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden"
    >
      <nav
        aria-label="Mobile floating navigation"
        className="pointer-events-auto w-full max-w-[404px] rounded-[999px] border border-[#E5E5E5] bg-[#FFFFFF] p-1.5 shadow-[0_8px_28px_rgba(37,37,37,0.10)]"
      >
        <ul className="grid grid-cols-5 items-center gap-0.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive =
              href === "/"
                ? pathname === "/"
                : pathname === href || pathname.startsWith(`${href}/`);

            const showCartBadge =
              href === "/cart" && isHydrated && cartCount > 0;

            return (
              <li key={href} className="min-w-0">
                <button
                  type="button"
                  onClick={() => router.push(href)}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={
                    showCartBadge
                      ? `${label} (${cartCount} ${cartCount === 1 ? "item" : "items"})`
                      : label
                  }
                  className="relative flex w-full flex-col items-center justify-center gap-0.5 rounded-[999px] py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920]"
                >
                  {isActive ? (
                    <motion.span
                      layoutId="floating-nav-active-pill"
                      className="absolute inset-0 rounded-[999px] bg-[#FCE8E9]"
                      transition={{
                        type: "spring",
                        stiffness: 460,
                        damping: 36,
                      }}
                    />
                  ) : null}

                  <span className="relative z-10 flex items-center justify-center">
                    <Icon
                      className={`h-[20px] w-[20px] transition-colors duration-200 ${
                        isActive ? "text-[#D71920]" : "text-[#858585]"
                      }`}
                      strokeWidth={isActive ? 2.2 : 1.75}
                    />

                    {showCartBadge ? (
                      <motion.span
                        key={cartCount}
                        initial={{ scale: 0.7 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.18 }}
                        className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D71920] px-1 text-[9px] font-bold leading-none text-[#FFFFFF]"
                      >
                        {cartCount > 99 ? "99+" : cartCount}
                      </motion.span>
                    ) : null}
                  </span>

                  <span
                    className={`relative z-10 truncate text-[10px] leading-tight transition-colors duration-200 ${
                      isActive
                        ? "font-semibold text-[#D71920]"
                        : "font-medium text-[#858585]"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
