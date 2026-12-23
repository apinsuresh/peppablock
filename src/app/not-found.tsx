import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-brand-white px-4 py-16 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-brand-grey md:text-base">
        The page or product you&apos;re looking for may have moved. Let&apos;s
        get you back to everyday essentials.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-brand-white hover:opacity-90"
        >
          Go Home
        </Link>
        <Link
          href="/shop"
          className="rounded-full border border-brand-charcoal px-6 py-3 text-sm font-semibold text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-white"
        >
          Shop All
        </Link>
      </div>
    </div>
  );
}
