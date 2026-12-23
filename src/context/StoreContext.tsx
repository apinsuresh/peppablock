"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MOCK_PRODUCTS } from "@/data/products";
import {
  calculateShipping,
  calculateSubtotal,
  evaluateDiscountCode,
  resolveCartItems,
} from "@/services/cartService";
import type {
  AppliedDiscount,
  CartItem,
  Product,
  ResolvedCartItem,
} from "@/types/commerce";

const CART_STORAGE_KEY = "peppablock_cart_v1";
const WISHLIST_STORAGE_KEY = "peppablock_wishlist_v1";
const DISCOUNT_STORAGE_KEY = "peppablock_discount_v1";

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  catalog: Product[];
  cart: CartItem[];
  resolvedCart: ResolvedCartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: AppliedDiscount | null;
  cartDiscountAmount: number;
  cartShipping: number;
  cartTotal: number;
  wishlist: string[];
  wishlistProducts: Product[];
  wishlistCount: number;
  isCartDrawerOpen: boolean;
  isSearchOpen: boolean;
  isHydrated: boolean;
  toast: ToastMessage | null;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addToCart: (
    productId: string,
    quantity?: number,
    variantId?: string,
    variantLabel?: string,
    openDrawer?: boolean
  ) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateCartQuantity: (
    productId: string,
    quantity: number,
    variantId?: string
  ) => void;
  clearCart: () => void;
  moveToWishlist: (productId: string, variantId?: string) => void;
  applyDiscountCode: (
    code: string
  ) => { ok: true; discount: AppliedDiscount } | { ok: false; error: string };
  removeDiscountCode: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function getCartKey(productId: string, variantId?: string): string {
  return `${productId}__${variantId ?? "default"}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string | null>(
    null
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Hydrate cart and wishlist from localStorage once on mount
  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
      const savedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
      const savedDiscount = window.localStorage.getItem(DISCOUNT_STORAGE_KEY);
      if (savedDiscount) {
        setAppliedDiscountCode(savedDiscount);
      }
    } catch {
      // Ignore malformed storage data
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist cart changes
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart, isHydrated]);

  // Persist wishlist changes
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore quota errors
    }
  }, [wishlist, isHydrated]);

  // Persist discount code
  useEffect(() => {
    if (!isHydrated) return;
    try {
      if (appliedDiscountCode) {
        window.localStorage.setItem(DISCOUNT_STORAGE_KEY, appliedDiscountCode);
      } else {
        window.localStorage.removeItem(DISCOUNT_STORAGE_KEY);
      }
    } catch {
      // Ignore quota errors
    }
  }, [appliedDiscountCode, isHydrated]);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  const addToCart = useCallback(
    (
      productId: string,
      quantity = 1,
      variantId?: string,
      variantLabel?: string,
      openDrawer = true
    ) => {
      const product = MOCK_PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      const resolvedVariantId = variantId ?? product.variants?.[0]?.id;
      const resolvedVariantLabel =
        variantLabel ?? product.variants?.[0]?.label;

      setCart((prev) => {
        const targetKey = getCartKey(productId, resolvedVariantId);
        const existingIndex = prev.findIndex(
          (item) => getCartKey(item.productId, item.variantId) === targetKey
        );
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: Math.min(20, next[existingIndex].quantity + quantity),
          };
          return next;
        }
        return [
          ...prev,
          {
            productId,
            variantId: resolvedVariantId,
            variantLabel: resolvedVariantLabel,
            quantity: Math.min(20, quantity),
          },
        ];
      });

      showToast(`Added ${product.shortTitle} to cart`);
      if (openDrawer) {
        setIsCartDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: string, variantId?: string) => {
      const targetKey = getCartKey(productId, variantId);
      setCart((prev) =>
        prev.filter(
          (item) => getCartKey(item.productId, item.variantId) !== targetKey
        )
      );
      showToast("Removed item from cart");
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      const targetKey = getCartKey(productId, variantId);
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (item) => getCartKey(item.productId, item.variantId) !== targetKey
          )
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          getCartKey(item.productId, item.variantId) === targetKey
            ? { ...item, quantity: Math.min(20, quantity) }
            : item
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedDiscountCode(null);
    showToast("Cart cleared");
  }, [showToast]);

  const moveToWishlist = useCallback(
    (productId: string, variantId?: string) => {
      const targetKey = getCartKey(productId, variantId);
      setCart((prev) =>
        prev.filter(
          (item) => getCartKey(item.productId, item.variantId) !== targetKey
        )
      );
      setWishlist((prev) =>
        prev.includes(productId) ? prev : [productId, ...prev]
      );
      showToast("Saved for later in wishlist");
    },
    [showToast]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [productId, ...prev];
        showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
        return next;
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const resolvedCart = useMemo(
    () => resolveCartItems(cart, MOCK_PRODUCTS),
    [cart]
  );
  const cartCount = useMemo(
    () => resolvedCart.reduce((sum, item) => sum + item.quantity, 0),
    [resolvedCart]
  );
  const cartSubtotal = useMemo(
    () => calculateSubtotal(resolvedCart),
    [resolvedCart]
  );
  const cartDiscount = useMemo<AppliedDiscount | null>(() => {
    if (!appliedDiscountCode || cartSubtotal <= 0) return null;
    const res = evaluateDiscountCode(appliedDiscountCode, cartSubtotal);
    return res.ok ? res.discount : null;
  }, [appliedDiscountCode, cartSubtotal]);
  const cartDiscountAmount = cartDiscount?.amount ?? 0;
  const discountedSubtotal = Math.max(0, cartSubtotal - cartDiscountAmount);
  const cartShipping = useMemo(
    () => calculateShipping(discountedSubtotal),
    [discountedSubtotal]
  );
  const cartTotal = discountedSubtotal + cartShipping;

  const applyDiscountCode = useCallback(
    (code: string) => {
      const res = evaluateDiscountCode(code, cartSubtotal);
      if (res.ok) {
        setAppliedDiscountCode(res.discount.code);
        showToast(`Applied code ${res.discount.code}`);
      }
      return res;
    },
    [cartSubtotal, showToast]
  );

  const removeDiscountCode = useCallback(() => {
    setAppliedDiscountCode(null);
    showToast("Discount code removed");
  }, [showToast]);

  const wishlistProducts = useMemo(() => {
    const byId = new Map(MOCK_PRODUCTS.map((p) => [p.id, p]));
    return wishlist
      .map((id) => byId.get(id))
      .filter((p): p is Product => Boolean(p));
  }, [wishlist]);

  const value = useMemo<StoreContextValue>(
    () => ({
      catalog: MOCK_PRODUCTS,
      cart,
      resolvedCart,
      cartCount,
      cartSubtotal,
      cartDiscount,
      cartDiscountAmount,
      cartShipping,
      cartTotal,
      wishlist,
      wishlistProducts,
      wishlistCount: wishlist.length,
      isCartDrawerOpen,
      isSearchOpen,
      isHydrated,
      toast,
      openCartDrawer: () => setIsCartDrawerOpen(true),
      closeCartDrawer: () => setIsCartDrawerOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      moveToWishlist,
      applyDiscountCode,
      removeDiscountCode,
      toggleWishlist,
      isWishlisted,
      showToast,
    }),
    [
      cart,
      resolvedCart,
      cartCount,
      cartSubtotal,
      cartDiscount,
      cartDiscountAmount,
      cartShipping,
      cartTotal,
      wishlist,
      wishlistProducts,
      isCartDrawerOpen,
      isSearchOpen,
      isHydrated,
      toast,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      moveToWishlist,
      applyDiscountCode,
      removeDiscountCode,
      toggleWishlist,
      isWishlisted,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
