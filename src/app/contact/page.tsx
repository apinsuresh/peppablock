"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="bg-brand-white">
      <div className="border-b border-brand-border bg-brand-light-grey">
        <div className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
            Support
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-charcoal md:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 max-w-xl text-sm text-brand-grey md:text-base">
            Questions about a product, order, or bulk gifting? Our team replies
            within 24 business hours.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 py-12 pb-20 md:grid-cols-12 md:px-6">
        <div className="space-y-4 md:col-span-5">
          <div className="flex items-start gap-3.5 rounded-2xl border border-brand-border p-5">
            <Mail className="mt-0.5 h-5 w-5 text-brand-red" />
            <div>
              <h2 className="text-sm font-bold text-brand-charcoal">Email</h2>
              <p className="mt-0.5 text-sm text-brand-grey">
                hello@peppablock.in
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-brand-border p-5">
            <Phone className="mt-0.5 h-5 w-5 text-brand-red" />
            <div>
              <h2 className="text-sm font-bold text-brand-charcoal">Hours</h2>
              <p className="mt-0.5 text-sm text-brand-grey">
                Mon – Sat, 10:00 AM to 6:30 PM IST
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-brand-border p-5">
            <MapPin className="mt-0.5 h-5 w-5 text-brand-red" />
            <div>
              <h2 className="text-sm font-bold text-brand-charcoal">
                Shipping From
              </h2>
              <p className="mt-0.5 text-sm text-brand-grey">
                Pan-India fulfillment across 18,000+ pin codes.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-light-grey p-6 md:col-span-7 md:p-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 className="h-10 w-10 text-brand-red" />
              <h2 className="mt-3 text-lg font-bold text-brand-charcoal">
                Message received
              </h2>
              <p className="mt-1 text-sm text-brand-grey">
                Thanks for reaching out. We&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 rounded-full border border-brand-charcoal px-5 py-2 text-xs font-semibold text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-white"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-brand-charcoal"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-white px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-grey focus:border-brand-charcoal focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase tracking-wider text-brand-charcoal"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-white px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-grey focus:border-brand-charcoal focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-brand-charcoal"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-white px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-grey focus:border-brand-charcoal focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-brand-red py-3.5 text-sm font-bold text-brand-white transition-opacity hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
