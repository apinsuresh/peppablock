"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Eye,
  EyeOff,
  Heart,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Moon,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Sun,
  Trash2,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useTheme } from "@/context/ThemeContext";
import { formatINR } from "@/services/cartService";

interface SavedAddress {
  id: string;
  label: string;
  line1: string;
  city: string;
  pincode: string;
}

interface DemoUserProfile {
  name: string;
  email: string;
  phone: string;
  addresses: SavedAddress[];
}

const ACCOUNT_STORAGE_KEY = "kaayaa_account_v1";

type AccountTab = "orders" | "addresses" | "saved" | "profile";

export default function AccountPage() {
  const {
    cartCount,
    cartSubtotal,
    wishlistProducts,
    wishlistCount,
    isHydrated,
    showToast,
  } = useStore();
  const { isDark, toggleTheme } = useTheme();

  const [user, setUser] = useState<DemoUserProfile | null>(null);
  const [accountReady, setAccountReady] = useState(false);

  // Auth form state
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotSentMsg, setForgotSentMsg] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  // Authenticated UI state
  const [activeTab, setActiveTab] = useState<AccountTab>("orders");
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrLine, setAddrLine] = useState("");
  const [addrCity, setAddrCity] = useState("");
  const [addrPin, setAddrPin] = useState("");

  // Edit profile state
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoUserProfile;
        if (parsed && parsed.email) {
          setUser(parsed);
          setEditName(parsed.name);
          setEditPhone(parsed.phone || "");
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setAccountReady(true);
    }
  }, []);

  const persistUser = (next: DemoUserProfile | null) => {
    setUser(next);
    try {
      if (next) {
        window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(next));
      } else {
        window.localStorage.removeItem(ACCOUNT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const email = emailInput.trim().toLowerCase();
    if (!email || !email.includes("@")) {
      setAuthError("Please enter a valid email address.");
      return;
    }
    if (passwordInput.trim().length < 4) {
      setAuthError("Please enter a password (at least 4 characters).");
      return;
    }
    if (authMode === "signup" && !nameInput.trim()) {
      setAuthError("Please enter your full name.");
      return;
    }

    const displayName =
      authMode === "signup"
        ? nameInput.trim()
        : email.split("@")[0].replace(/[._-]/g, " ");

    const nextUser: DemoUserProfile = {
      name:
        displayName.charAt(0).toUpperCase() + displayName.slice(1),
      email,
      phone: phoneInput.trim(),
      addresses: [],
    };
    persistUser(nextUser);
    setEditName(nextUser.name);
    setEditPhone(nextUser.phone);
    setAuthError(null);
    setPasswordInput("");
    showToast(
      authMode === "signup"
        ? `Welcome to Kaayaa, ${nextUser.name}!`
        : `Signed in as ${nextUser.name}`
    );
  };

  const handleLogout = () => {
    persistUser(null);
    setActiveTab("orders");
    showToast("Logged out");
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !addrLine.trim() || !addrCity.trim() || !addrPin.trim()) return;
    const nextAddr: SavedAddress = {
      id: `addr-${Date.now()}`,
      label: addrLabel.trim() || "Home",
      line1: addrLine.trim(),
      city: addrCity.trim(),
      pincode: addrPin.trim(),
    };
    const updated = { ...user, addresses: [nextAddr, ...user.addresses] };
    persistUser(updated);
    setAddrLine("");
    setAddrCity("");
    setAddrPin("");
    setShowAddAddress(false);
    showToast("Address saved");
  };

  const handleDeleteAddress = (id: string) => {
    if (!user) return;
    persistUser({
      ...user,
      addresses: user.addresses.filter((a) => a.id !== id),
    });
    showToast("Address removed");
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editName.trim()) return;
    persistUser({
      ...user,
      name: editName.trim(),
      phone: editPhone.trim(),
    });
    showToast("Profile updated");
  };

  const initials = user
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "K";

  return (
    <div className="min-h-[85vh] bg-[#FBF7F1] md:bg-brand-white">
      {/* Curved Vibrant Red Account Header */}
      <div className="relative overflow-hidden bg-[#E50924] text-white">
        {/* Subtle line-art kitchen pot & jars illustration (top-right, matching reference) */}
        <svg
          viewBox="0 0 120 72"
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 h-16 w-28 opacity-25 md:right-8 md:top-6 md:h-20 md:w-32"
        >
          {/* Pot */}
          <rect x="10" y="24" width="44" height="32" rx="8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M12 24c0-6 9-10 20-10s20 4 20 10" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="27" y1="10" x2="37" y2="10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="3" y1="34" x2="10" y2="34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="54" y1="34" x2="61" y2="34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          {/* Tall jar */}
          <rect x="64" y="20" width="22" height="36" rx="5" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
          <rect x="66" y="14" width="18" height="6" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="68" y1="34" x2="82" y2="34" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="68" y1="42" x2="82" y2="42" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          {/* Small jar */}
          <rect x="92" y="30" width="18" height="26" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <rect x="94" y="25" width="14" height="5" rx="1.8" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        </svg>

        <div className="relative z-10 mx-auto max-w-3xl px-4 pb-12 pt-6 md:px-6 md:pb-14 md:pt-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                style={{ backgroundColor: "#FFFFFF" }}
                className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full text-base font-extrabold text-[#E50924] shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
              >
                {user ? initials : <User className="h-6 w-6" strokeWidth={2.1} />}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/90">
                  Account
                </p>
                <h1 className="truncate text-[22px] font-extrabold tracking-tight text-white md:text-2xl">
                  {user ? user.name : "Welcome to Kaayaa"}
                </h1>
                <p className="text-xs leading-snug text-white/90">
                  {user
                    ? user.email
                    : "Sign in to manage orders, addresses & saved items."}
                </p>
              </div>
            </div>

            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border border-white/40 bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#E50924]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Log out</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Smooth asymmetric curved bottom edge into warm cream */}
        <svg
          viewBox="0 0 400 32"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 block h-7 w-full"
        >
          <path
            d="M 0 18 Q 100 0 210 18 T 400 8 L 400 32 L 0 32 Z"
            fill="#FBF7F1"
            className="md:fill-white"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-28 pt-2 md:px-6 md:pb-16 md:pt-4">
        {/* Appearance / Dark Mode Toggle (available signed in or out) */}
        <div className="mb-4 flex items-center justify-between rounded-2xl bg-white px-4 py-3.5 shadow-[0_8px_24px_rgba(23,19,19,0.05)] md:hidden">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE8EA] text-[#E50924]">
              {isDark ? (
                <Moon className="h-[18px] w-[18px]" strokeWidth={2} />
              ) : (
                <Sun className="h-[18px] w-[18px]" strokeWidth={2} />
              )}
            </span>
            <div>
              <p className="text-[13px] font-bold text-[#171717]">
                {isDark ? "Dark Mode" : "Light Mode"}
              </p>
              <p className="text-[11px] text-[#7A7A7A]">
                Tap to switch app appearance
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            className={`relative inline-flex h-7 w-12 flex-shrink-0 items-center rounded-full transition-colors ${
              isDark ? "bg-[#C94A52]" : "bg-[#E5E5E5]"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                isDark ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {!accountReady ? (
          <div className="h-56 animate-pulse rounded-2xl bg-brand-light-grey" />
        ) : !user ? (
          /* UNAUTHENTICATED VIEW: Premium Mobile Login / Signup Card */
          <div className="space-y-4">
            <div className="rounded-[28px] bg-white p-5 shadow-[0_14px_38px_rgba(23,19,19,0.06)] sm:p-6">
              {/* Segmented Control */}
              <div className="relative grid grid-cols-2 rounded-full bg-[#F7F3EE] p-1">
                {(["login", "signup"] as const).map((mode) => {
                  const active = authMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setAuthMode(mode);
                        setAuthError(null);
                        setForgotSentMsg(null);
                      }}
                      className={`relative z-10 rounded-full py-2.5 text-[13px] font-bold transition-colors ${
                        active ? "text-white" : "text-[#57534E] hover:text-[#171717]"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="account-auth-pill"
                          transition={{
                            type: "spring",
                            stiffness: 460,
                            damping: 36,
                          }}
                          className="absolute inset-0 -z-10 rounded-full bg-[#E50924] shadow-[0_4px_12px_rgba(229,9,36,0.28)]"
                        />
                      ) : null}
                      {mode === "login" ? "Log In" : "Sign Up"}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                {authMode === "signup" ? (
                  <div>
                    <label
                      htmlFor="acc-name"
                      className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]"
                    >
                      <User className="h-3.5 w-3.5 text-[#E50924]" strokeWidth={2.2} />
                      <span>Full Name</span>
                    </label>
                    <input
                      id="acc-name"
                      name="name"
                      type="text"
                      required
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#DCE3EC] bg-[#EEF2F7] px-4 py-3 text-sm font-medium text-[#171717] placeholder:text-[#8A94A6] focus:border-[#E50924] focus:bg-white focus:outline-none"
                    />
                  </div>
                ) : null}

                <div>
                  <label
                    htmlFor="acc-email"
                    className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#E50924]" strokeWidth={2.2} />
                    <span>Email Address</span>
                  </label>
                  <input
                    id="acc-email"
                    name="email"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      if (forgotSentMsg) setForgotSentMsg(null);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#DCE3EC] bg-[#EEF2F7] px-4 py-3 text-sm font-medium text-[#171717] placeholder:text-[#8A94A6] focus:border-[#E50924] focus:bg-white focus:outline-none"
                  />
                </div>

                {authMode === "signup" ? (
                  <div>
                    <label
                      htmlFor="acc-phone"
                      className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#E50924]" strokeWidth={2.2} />
                      <span>Mobile Number (Optional)</span>
                    </label>
                    <input
                      id="acc-phone"
                      name="phone"
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-[#DCE3EC] bg-[#EEF2F7] px-4 py-3 text-sm font-medium text-[#171717] placeholder:text-[#8A94A6] focus:border-[#E50924] focus:bg-white focus:outline-none"
                    />
                  </div>
                ) : null}

                <div>
                  <label
                    htmlFor="acc-password"
                    className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#171717]"
                  >
                    <Lock className="h-3.5 w-3.5 text-[#E50924]" strokeWidth={2.2} />
                    <span>Password</span>
                  </label>
                  <div className="relative">
                    <input
                      id="acc-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-[#DCE3EC] bg-[#EEF2F7] py-3 pl-4 pr-11 text-sm font-medium text-[#171717] placeholder:text-[#8A94A6] focus:border-[#E50924] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#57534E] transition-colors hover:text-[#171717]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-[18px] w-[18px]" strokeWidth={1.9} />
                      ) : (
                        <Eye className="h-[18px] w-[18px]" strokeWidth={1.9} />
                      )}
                    </button>
                  </div>

                  {authMode === "login" ? (
                    <div className="mt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setForgotSentMsg(
                            "Password reset emails activate once Shopify Customer Accounts are connected."
                          );
                          showToast("Password reset preview notice shown below");
                        }}
                        className="text-xs font-semibold text-[#E50924] hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>
                  ) : null}
                </div>

                {authError ? (
                  <p role="alert" className="text-xs font-medium text-[#E50924]">
                    {authError}
                  </p>
                ) : null}

                {forgotSentMsg ? (
                  <p
                    role="status"
                    className="rounded-xl border border-[#E5E5E5] bg-[#FFF8F1] px-3.5 py-2.5 text-[11px] font-medium text-[#252525]"
                  >
                    {forgotSentMsg}
                  </p>
                ) : null}

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E50924] py-3.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(229,9,36,0.32)] transition-all hover:bg-[#c80820]"
                >
                  <span>
                    {authMode === "login" ? "Log In" : "Create Account"}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                </motion.button>
              </form>

              {/* Divider */}
              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-brand-border" />
                <span className="text-[11px] font-medium text-brand-grey">
                  or continue with
                </span>
                <span className="h-px flex-1 bg-brand-border" />
              </div>

              {/* Equal-width Google & Apple Social Login Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      "Google sign-in connects via Shopify Customer Accounts in the next phase."
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-border bg-brand-light-grey py-2.5 text-xs font-semibold text-brand-charcoal transition-colors hover:border-brand-charcoal"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.11A12 12 0 0 0 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28V6.61H1.26A12 12 0 0 0 0 12c0 1.94.46 3.77 1.26 5.39l4.01-3.11z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.26 6.61l4.01 3.11c.95-2.85 3.6-4.96 6.73-4.96z"
                    />
                  </svg>
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      "Apple sign-in connects via Shopify Customer Accounts in the next phase."
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-border bg-brand-light-grey py-2.5 text-xs font-semibold text-brand-charcoal transition-colors hover:border-brand-charcoal"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  <span>Apple</span>
                </button>
              </div>

              <p className="mt-4 text-center text-[10.5px] text-brand-grey">
                Preview account stored locally. Passwords are never saved.
              </p>
            </div>

            {/* Quick Links while signed out */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/wishlist"
                className="flex items-center justify-between gap-2 rounded-2xl bg-white p-3.5 shadow-[0_8px_24px_rgba(23,19,19,0.05)]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Heart className="h-5 w-5 flex-shrink-0 text-[#E50924]" strokeWidth={2} />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold text-[#171717]">
                      Wishlist
                    </p>
                    <p className="truncate text-[11px] text-[#7A7A7A]">
                      {isHydrated ? `${wishlistCount} saved` : "—"}
                    </p>
                  </div>
                </div>
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#FCE8EA] text-[#E50924]">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              </Link>

              <Link
                href="/cart"
                className="flex items-center justify-between gap-2 rounded-2xl bg-white p-3.5 shadow-[0_8px_24px_rgba(23,19,19,0.05)]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 flex-shrink-0 text-[#E50924]" strokeWidth={2} />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold text-[#171717]">
                      Cart
                    </p>
                    <p className="truncate text-[11px] text-[#7A7A7A]">
                      {isHydrated
                        ? `${cartCount} · ${formatINR(cartSubtotal)}`
                        : "—"}
                    </p>
                  </div>
                </div>
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#FCE8EA] text-[#E50924]">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </div>
        ) : (
          /* AUTHENTICATED VIEW: Profile, Orders, Addresses, Saved Items */
          <div className="space-y-5">
            {/* Section Tabs */}
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {(
                [
                  { id: "orders", label: "Orders", icon: Package },
                  { id: "addresses", label: "Addresses", icon: MapPin },
                  {
                    id: "saved",
                    label: `Saved (${wishlistCount})`,
                    icon: Heart,
                  },
                  { id: "profile", label: "Profile", icon: User },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`inline-flex flex-shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                      active
                        ? "bg-[#FCE8EA] text-[#E50924]"
                        : "bg-brand-light-grey text-brand-grey hover:text-brand-charcoal"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "orders" ? (
                <div className="rounded-2xl border border-brand-border bg-brand-light-grey px-5 py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-white text-brand-grey">
                    <Package className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <h2 className="mt-4 text-base font-bold text-brand-charcoal">
                    No orders yet
                  </h2>
                  <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-brand-grey">
                    Your confirmed orders and tracking updates will appear here
                    once Shopify Checkout is connected.
                  </p>
                  <Link
                    href="/shop"
                    className="mt-5 inline-flex rounded-full bg-[#E50924] px-6 py-2.5 text-xs font-bold text-white"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : null}

              {activeTab === "addresses" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-brand-charcoal">
                      Saved Addresses ({user.addresses.length})
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowAddAddress((v) => !v)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#E50924] px-3.5 py-1.5 text-xs font-bold text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{showAddAddress ? "Cancel" : "Add"}</span>
                    </button>
                  </div>

                  {showAddAddress ? (
                    <form
                      onSubmit={handleAddAddress}
                      className="space-y-3 rounded-2xl border border-brand-border bg-brand-light-grey p-4"
                    >
                      <input
                        type="text"
                        value={addrLabel}
                        onChange={(e) => setAddrLabel(e.target.value)}
                        placeholder="Label (Home, Work...)"
                        className="w-full rounded-xl border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-charcoal focus:border-[#E50924] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={addrLine}
                        onChange={(e) => setAddrLine(e.target.value)}
                        placeholder="Street address / Flat / Landmark"
                        className="w-full rounded-xl border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-charcoal focus:border-[#E50924] focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          required
                          value={addrCity}
                          onChange={(e) => setAddrCity(e.target.value)}
                          placeholder="City & State"
                          className="w-full rounded-xl border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-charcoal focus:border-[#E50924] focus:outline-none"
                        />
                        <input
                          type="text"
                          required
                          value={addrPin}
                          onChange={(e) => setAddrPin(e.target.value)}
                          placeholder="PIN Code"
                          className="w-full rounded-xl border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-charcoal focus:border-[#E50924] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full rounded-full bg-[#E50924] py-2.5 text-xs font-bold text-white"
                      >
                        Save Address
                      </button>
                    </form>
                  ) : null}

                  {user.addresses.length === 0 ? (
                    <div className="rounded-2xl border border-brand-border bg-brand-light-grey p-8 text-center text-xs text-brand-grey">
                      No saved addresses yet. Tap Add to store one on this
                      device.
                    </div>
                  ) : (
                    <ul className="space-y-2.5">
                      {user.addresses.map((addr) => (
                        <li
                          key={addr.id}
                          className="flex items-start justify-between gap-3 rounded-2xl border border-brand-border bg-brand-white p-4"
                        >
                          <div>
                            <span className="inline-block rounded-full bg-[#FCE8EA] px-2.5 py-0.5 text-[10px] font-bold text-[#E50924]">
                              {addr.label}
                            </span>
                            <p className="mt-1.5 text-sm font-medium text-brand-charcoal">
                              {addr.line1}
                            </p>
                            <p className="text-xs text-brand-grey">
                              {addr.city} — {addr.pincode}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteAddress(addr.id)}
                            aria-label="Remove address"
                            className="rounded-full p-2 text-brand-grey hover:text-[#E50924]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null}

              {activeTab === "saved" ? (
                wishlistProducts.length === 0 ? (
                  <div className="rounded-2xl border border-brand-border bg-brand-light-grey p-10 text-center">
                    <p className="text-sm font-bold text-brand-charcoal">
                      No saved items yet
                    </p>
                    <Link
                      href="/explore"
                      className="mt-4 inline-flex rounded-full bg-[#E50924] px-5 py-2.5 text-xs font-bold text-white"
                    >
                      Explore Feed
                    </Link>
                  </div>
                ) : (
                  <ul className="divide-y divide-brand-border rounded-2xl border border-brand-border bg-brand-white">
                    {wishlistProducts.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/products/${item.handle}`}
                          className="flex items-center gap-3.5 p-3.5 hover:bg-brand-light-grey"
                        >
                          <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl bg-brand-light-grey">
                            <Image
                              src={item.images[0].url}
                              alt={item.images[0].alt}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-brand-charcoal">
                              {item.shortTitle}
                            </p>
                            <p className="text-xs font-bold text-[#E50924]">
                              {formatINR(item.price)}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-brand-grey" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )
              ) : null}

              {activeTab === "profile" ? (
                <form
                  onSubmit={handleSaveProfile}
                  className="space-y-4 rounded-2xl border border-brand-border bg-brand-white p-5"
                >
                  <div>
                    <label
                      htmlFor="profile-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brand-charcoal"
                    >
                      Full Name
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-brand-border bg-brand-light-grey px-4 py-2.5 text-sm text-brand-charcoal focus:border-[#E50924] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="profile-email"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brand-charcoal"
                    >
                      Email
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      disabled
                      value={user.email}
                      className="mt-1 w-full cursor-not-allowed rounded-xl border border-brand-border bg-brand-light-grey px-4 py-2.5 text-sm text-brand-grey"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="profile-phone"
                      className="block text-[11px] font-bold uppercase tracking-wider text-brand-charcoal"
                    >
                      Phone Number
                    </label>
                    <input
                      id="profile-phone"
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1 w-full rounded-xl border border-brand-border bg-brand-light-grey px-4 py-2.5 text-sm text-brand-charcoal focus:border-[#E50924] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#E50924] py-3 text-sm font-bold text-white"
                  >
                    Save Changes
                  </button>
                </form>
              ) : null}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
