"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="border-t border-brand-border bg-brand-white py-12 md:py-16">
      <div className="mx-auto max-w-2xl px-4 text-center md:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-red">
          Stay in the loop
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-charcoal md:text-3xl">
          New drops, zero clutter.
        </h2>
        <p className="mt-2 text-sm text-brand-grey md:text-base">
          Be the first to know about restocks, new everyday essentials, and
          member-only launches.
        </p>

        {submitted ? (
          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-light-grey px-5 py-3 text-sm font-medium text-brand-charcoal">
            <CheckCircle2 className="h-4 w-4 text-brand-red" />
            <span>You&apos;re on the list. Welcome to PEPPABLOCK.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 rounded-full border border-brand-border bg-brand-light-grey px-5 py-3 text-sm text-brand-charcoal placeholder:text-brand-grey focus:border-brand-charcoal focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-brand-white transition-opacity hover:opacity-90"
            >
              <span>Subscribe</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
