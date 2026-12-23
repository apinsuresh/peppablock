import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about PEPPABLOCK — modern, accessible, thoughtfully curated home, kitchen, and lifestyle essentials.",
};

export default function AboutPage() {
  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
            Our Story
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
            Everyday Essentials. Better Living.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-grey md:text-base">
            PEPPABLOCK was created around a simple belief: the objects you reach
            for every day should look calm, work reliably, and stay affordable.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 pb-20 md:px-6">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-light-grey">
          <Image
            src="/images/promo-collection.jpg"
            alt="PEPPABLOCK everyday kitchen and home essentials collection"
            fill
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-brand-border p-5">
            <h2 className="text-sm font-bold text-brand-charcoal">
              01 · Thoughtful Design
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-brand-grey">
              We skip loud gimmicks and focus on clean proportions, tactile
              finishes, and smart dual-use functionality.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-border p-5">
            <h2 className="text-sm font-bold text-brand-charcoal">
              02 · Everyday Durability
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-brand-grey">
              Borosilicate glass, 304 stainless steel, and food-grade silicone
              built to handle real Indian kitchens daily.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-border p-5">
            <h2 className="text-sm font-bold text-brand-charcoal">
              03 · Honest Pricing
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-brand-grey">
              Direct-to-home curation keeps every essential accessible without
              inflated retail markups.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-light-grey p-6 text-center md:p-10">
          <h2 className="text-xl font-bold text-brand-charcoal">
            Ready to simplify your space?
          </h2>
          <p className="mt-2 text-sm text-brand-grey">
            Explore our complete range of kitchen, storage, and home essentials.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex rounded-full bg-brand-red px-7 py-3 text-sm font-bold text-brand-white hover:opacity-90"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}
