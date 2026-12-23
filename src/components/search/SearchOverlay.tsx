"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { searchProductsSync } from "@/services/productService";
import { formatINR } from "@/services/cartService";

const QUICK_TERMS = [
  "Oil Dispenser",
  "Kitchen",
  "Storage",
  "Glass Jars",
  "Frother",
  "Tumbler",
];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch, catalog } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(
    () => searchProductsSync(catalog, query),
    [catalog, query]
  );

  return (
    <AnimatePresence>
      {isSearchOpen ? (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search products"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-[2px]"
            onClick={closeSearch}
          />

          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 max-h-[85vh] w-full overflow-hidden border-b border-brand-border bg-brand-white shadow-xl"
          >
            <div className="mx-auto max-w-4xl px-4 py-4 md:px-6 md:py-6">
              {/* Input Row */}
              <div className="flex items-center gap-3 rounded-full border border-brand-border bg-brand-light-grey px-4 py-2.5 focus-within:border-brand-charcoal">
                <Search className="h-5 w-5 flex-shrink-0 text-brand-grey" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search oil dispenser, storage jars, kitchen..."
                  className="w-full bg-transparent text-sm text-brand-charcoal placeholder:text-brand-grey focus:outline-none md:text-base"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="rounded-full p-1 text-brand-grey hover:text-brand-charcoal"
                    aria-label="Clear search query"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={closeSearch}
                  className="ml-1 rounded-full border border-brand-border bg-brand-white px-3 py-1 text-xs font-medium text-brand-charcoal hover:bg-brand-light-grey"
                >
                  Close
                </button>
              </div>

              {/* Quick Terms */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-brand-grey">
                  Popular:
                </span>
                {QUICK_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-brand-border bg-brand-white px-3 py-1 text-xs font-medium text-brand-charcoal transition-colors hover:border-brand-red hover:text-brand-red"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Results */}
              <div className="mt-5 max-h-[55vh] overflow-y-auto pb-2">
                {results.length === 0 ? (
                  <div className="rounded-xl border border-brand-border bg-brand-light-grey px-6 py-10 text-center">
                    <p className="text-sm font-semibold text-brand-charcoal">
                      No products matched &ldquo;{query}&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-brand-grey">
                      Try searching for &ldquo;kitchen&rdquo;, &ldquo;storage&rdquo;, or &ldquo;glass&rdquo;.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {results.slice(0, 6).map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.handle}`}
                        onClick={closeSearch}
                        className="group flex items-center gap-3.5 rounded-xl border border-brand-border bg-brand-white p-2.5 transition-colors hover:border-brand-charcoal"
                      >
                        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-brand-light-grey">
                          <Image
                            src={product.images[0].url}
                            alt={product.images[0].alt}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-brand-charcoal group-hover:text-brand-red">
                            {product.shortTitle}
                          </p>
                          <p className="text-xs capitalize text-brand-grey">
                            {product.category.replace("-", " ")}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-brand-charcoal">
                            {formatINR(product.price)}
                          </p>
                        </div>
                        <ArrowRight className="mr-1 h-4 w-4 flex-shrink-0 text-brand-grey transition-transform group-hover:translate-x-0.5 group-hover:text-brand-red" />
                      </Link>
                    ))}
                  </div>
                )}

                {query.trim() && results.length > 0 ? (
                  <div className="mt-4 text-center">
                    <Link
                      href={`/shop?q=${encodeURIComponent(query.trim())}`}
                      onClick={closeSearch}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline"
                    >
                      View all {results.length} results
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
