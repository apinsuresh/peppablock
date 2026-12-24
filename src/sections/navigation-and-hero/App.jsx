"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { Application } from "@splinetool/runtime";
import { useStore } from "@/context/StoreContext";
import "./style.css";

const KAAYAA_MENUS = {
  Shop: {
    links: [
      { href: "/shop", label: "All Essentials" },
      { href: "/categories/kitchen", label: "Kitchen" },
      { href: "/categories/storage", label: "Storage" },
      { href: "/categories/home-essentials", label: "Home Essentials" },
      { href: "/categories/trending", label: "Trending" },
      { href: "/categories/new-arrivals", label: "New Arrivals" },
    ],
    cards: [
      {
        href: "/products/2-in-1-glass-oil-spray-pour-dispenser-sage-green",
        label: "Oil Dispenser",
        image: "/images/oil-dispenser-main.jpg",
      },
      {
        href: "/categories/storage",
        label: "Glass Storage",
        image: "/images/storage-jars.jpg",
      },
    ],
  },
  Brand: {
    links: [
      { href: "/about", label: "About Kaayaa" },
      { href: "/explore", label: "Explore Feed" },
      { href: "/contact", label: "Contact Support" },
      { href: "/shipping-policy", label: "Shipping Policy" },
      { href: "/return-policy", label: "Return Policy" },
    ],
    cards: [
      {
        href: "/explore",
        label: "Discovery Feed",
        image: "/images/promo-collection.jpg",
      },
      {
        href: "/categories/new-arrivals",
        label: "New Drops",
        image: "/images/travel-tumbler.jpg",
      },
    ],
  },
};

function Cube() {
  const ref = useRef(null);
  const [desktop, setDesktop] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1024
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!desktop || !ref.current) return;
    let disposed = false;
    const app = new Application(ref.current, {
      renderMode: "continuous",
      renderer: "webgl",
    });

    app
      .load(
        "https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/cube.splinecode"
      )
      .then(() => {
        if (!disposed) window.heroScene = app;
      })
      .catch(() => {
        // Silently ignore WebGL load errors on unsupported GPUs
      });

    return () => {
      disposed = true;
      app.dispose();
    };
  }, [desktop]);

  return desktop ? (
    <div className="cube">
      <canvas ref={ref} aria-label="Interactive three dimensional cube" />
      <a
        className="spline-credit"
        href="https://spline.design"
        target="_blank"
        rel="noreferrer"
      >
        Made with Spline
      </a>
    </div>
  ) : null;
}

function DropdownMenu({ name }) {
  const data = KAAYAA_MENUS[name];
  if (!data) return null;

  return (
    <div key={name} className="dropdown-content">
      <div className="menu-links">
        {data.links.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
      <div className="menu-cards">
        {data.cards.map((card) => (
          <Link key={card.href} href={card.href} className="menu-card">
            <img src={card.image} alt={card.label} />
            <span>{card.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function NavigationAndHero() {
  const { cartCount, wishlistCount, openCartDrawer, openSearch, isHydrated } =
    useStore();
  const [active, setActive] = useState(null);
  const [present, setPresent] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef();

  useEffect(() => {
    if (active) {
      setPresent(active);
      return;
    }
    const id = setTimeout(() => setPresent(null), 150);
    return () => clearTimeout(id);
  }, [active]);

  const open = (n) => {
    clearTimeout(timer.current);
    setActive(n);
  };

  const leave = () => {
    timer.current = setTimeout(() => setActive(null), 140);
  };

  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    const scroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <main
      id="reconstruction"
      onPointerDown={(e) => {
        if (!e.target.closest("header")) setActive(null);
      }}
    >
      <header
        className={`resend-header ${active || scrolled ? "solid" : ""}`}
        onMouseLeave={leave}
      >
        <div className="header-inner">
          {/* Kaayaa Brand Logo */}
          <Link href="/" aria-label="Kaayaa Home" className="brand">
            <svg viewBox="0 0 180 48" style={{ height: 30, width: "auto" }}>
              <defs>
                <linearGradient
                  id="kaayaa-hero-logo-grad"
                  x1="0%"
                  y1="50%"
                  x2="100%"
                  y2="50%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="65%" stopColor="#F5F5F5" />
                  <stop offset="100%" stopColor="#D71920" />
                </linearGradient>
              </defs>
              <g fill="url(#kaayaa-hero-logo-grad)">
                <rect x="6" y="7" width="4.4" height="33" rx="1" />
                <polygon points="12.5,24.5 28.5,7 34.2,7 16.5,26.2" />
                <polygon points="14.5,22.8 34.5,40 28.2,40 12.2,26" />
              </g>
              <text
                x="37"
                y="39.5"
                fill="url(#kaayaa-hero-logo-grad)"
                fontFamily="Inter, system-ui, sans-serif"
                fontSize="43"
                fontWeight="400"
                letterSpacing="-1.2"
              >
                aayaa
              </text>
            </svg>
          </Link>

          {/* Centered Nav */}
          <div className="nav-links">
            {Object.keys(KAAYAA_MENUS).map((n) => (
              <button
                key={n}
                type="button"
                aria-expanded={active === n}
                aria-controls="navigation-dropdown"
                onMouseEnter={() => open(n)}
                onFocus={() => open(n)}
                onClick={() => open(active === n ? null : n)}
              >
                {n}
                <svg viewBox="0 0 24 24" width="14" height="14">
                  <path
                    d="m5 9 7 7 7-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            ))}
            <Link href="/explore" onMouseEnter={() => setActive(null)}>
              Explore
            </Link>
            <Link href="/categories" onMouseEnter={() => setActive(null)}>
              Categories
            </Link>
            <Link href="/contact" onMouseEnter={() => setActive(null)}>
              Contact
            </Link>
          </div>

          {/* Right Actions */}
          <div className="account">
            <button
              type="button"
              onClick={openSearch}
              className="icon-btn"
              aria-label="Search products"
            >
              <Search size={18} strokeWidth={1.8} />
            </button>
            <Link
              href="/wishlist"
              className="icon-btn"
              aria-label={`Wishlist (${isHydrated ? wishlistCount : 0})`}
            >
              <Heart size={18} strokeWidth={1.8} />
              {isHydrated && wishlistCount > 0 ? (
                <span className="badge-count">{wishlistCount}</span>
              ) : null}
            </Link>
            <button
              type="button"
              onClick={openCartDrawer}
              className="icon-btn"
              aria-label={`Shopping bag (${isHydrated ? cartCount : 0})`}
            >
              <ShoppingBag size={18} strokeWidth={1.8} />
              {isHydrated && cartCount > 0 ? (
                <span className="badge-count">{cartCount}</span>
              ) : null}
            </button>
            <Link href="/shop" className="button small">
              Shop now
            </Link>
          </div>
        </div>

        {present ? (
          <nav
            id="navigation-dropdown"
            aria-label={present}
            className={`dropdown ${!active ? "closing" : ""}`}
            onMouseEnter={() => clearTimeout(timer.current)}
          >
            <DropdownMenu name={present} />
          </nav>
        ) : null}
      </header>

      <div className="hero">
        <img
          src="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/bg-hero.jpg"
          className="floor"
          alt=""
        />
        <section className="hero-container">
          <div className="hero-row">
            <div className="hero-copy">
              <Link className="announcement" href="/categories/new-arrivals">
                <span>
                  New Arrivals · Free Delivery Above ₹499 <b>›</b>
                </span>
              </Link>
              <h1>
                Everyday
                <br />
                essentials
              </h1>
              <p>
                Thoughtfully selected home, kitchen, and lifestyle pieces
                crafted to bring calm simplicity into every daily routine.
              </p>
              <div className="actions">
                <Link className="button" href="/shop">
                  Shop now
                </Link>
                <Link href="/explore" className="documentation">
                  Explore feed
                </Link>
              </div>
            </div>
            <Cube />
            <img
              src="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/bg-light.avif"
              className="light-ray"
              alt=""
            />
          </div>
        </section>
      </div>
      <div className="section-end" />
    </main>
  );
}
