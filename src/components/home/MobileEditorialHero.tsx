"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function MobileEditorialHero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Subtle editorial parallax on scroll
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const dotY = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const productY = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <section
      ref={containerRef}
      aria-label="Kaayaa mobile hero"
      className="px-2.5 pb-2 pt-2 md:hidden"
    >
      <div className="relative overflow-hidden rounded-[28px] bg-[#E60023] shadow-[0_14px_34px_rgba(23,19,19,0.14)]">
        {/* Top vibrant red editorial section */}
        <div className="relative px-4 pt-5">
          {/* Eyebrow + minimal cream decorative circle */}
          <div className="flex items-center justify-between px-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FFF0DC]">
              Home · Kitchen · Lifestyle
            </p>
            <motion.span
              style={{ y: dotY }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 360,
                damping: 20,
                delay: 0.12,
              }}
              aria-hidden="true"
              className="h-5 w-5 rounded-full bg-[#FFF0DC]"
            />
          </div>

          {/* Oversized tall condensed arched KAAYAA display wordmark */}
          <motion.div
            style={{ y: wordmarkY }}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-1 select-none px-1"
          >
            <svg
              viewBox="0 0 600 180"
              className="block h-auto w-full overflow-visible"
              role="img"
              aria-label="KAAYAA"
            >
              {/* Tall condensed letters arranged on a clean symmetric poster arch — guaranteed 100% visible in every browser */}
              <g
                fill="#FFF0DC"
                fontFamily="var(--font-inter), Inter, 'Arial Black', sans-serif"
                fontWeight="900"
                fontSize="118"
                textAnchor="middle"
              >
                <text x="68" y="138" transform="translate(68,138) scale(0.76,1.38) rotate(-5) translate(-68,-138)">K</text>
                <text x="160" y="124" transform="translate(160,124) scale(0.76,1.42) rotate(-2.5) translate(-160,-124)">A</text>
                <text x="252" y="116" transform="translate(252,116) scale(0.76,1.45) rotate(-0.8) translate(-252,-116)">A</text>
                <text x="344" y="116" transform="translate(344,116) scale(0.76,1.45) rotate(0.8) translate(-344,-116)">Y</text>
                <text x="436" y="124" transform="translate(436,124) scale(0.76,1.42) rotate(2.5) translate(-436,-124)">A</text>
                <text x="528" y="138" transform="translate(528,138) scale(0.76,1.38) rotate(5) translate(-528,-138)">A</text>
              </g>
            </svg>
          </motion.div>

          {/* Frameless Real Product Cutouts overlapping the red-to-cream transition */}
          <motion.div
            style={{ y: productY }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-30 mx-auto -mt-4 flex items-end justify-center px-1"
          >
            {/* Left playful hand-drawn cream spark */}
            <svg
              viewBox="0 0 28 28"
              aria-hidden="true"
              className="mb-14 -mr-1 h-5 w-5 flex-shrink-0 text-[#FFF0DC]"
            >
              <line
                x1="22"
                y1="6"
                x2="10"
                y2="2"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <line
                x1="22"
                y1="14"
                x2="6"
                y2="12"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <line
                x1="22"
                y1="22"
                x2="10"
                y2="24"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>

            {/* Cutout 1: 2-in-1 Glass Oil Dispenser (NO frame, NO border, natural shadow) */}
            <div className="relative z-30 -mr-4 h-[158px] w-[96px] flex-shrink-0">
              <Image
                src="/images/cutouts/oil-dispenser.png"
                alt="2-in-1 Glass Oil Spray & Pour Dispenser"
                fill
                priority
                sizes="96px"
                className="object-contain object-bottom drop-shadow-[0_12px_16px_rgba(23,19,19,0.28)]"
              />
            </div>

            {/* Cutout 2: Airtight Glass Storage Jars (NO frame, NO border, natural shadow) */}
            <div className="relative z-20 -mr-4 h-[142px] w-[158px] flex-shrink-0">
              <Image
                src="/images/cutouts/storage-jars.png"
                alt="Airtight Stackable Glass Storage Jars"
                fill
                priority
                sizes="158px"
                className="object-contain object-bottom drop-shadow-[0_12px_16px_rgba(23,19,19,0.26)]"
              />
            </div>

            {/* Cutout 3: Insulated Travel Tumbler (NO frame, NO border, natural shadow) */}
            <div className="relative z-30 mb-0.5 h-[118px] w-[62px] flex-shrink-0">
              <Image
                src="/images/cutouts/travel-tumbler.png"
                alt="Insulated Steel Travel Tumbler"
                fill
                priority
                sizes="62px"
                className="object-contain object-bottom drop-shadow-[0_10px_14px_rgba(23,19,19,0.28)]"
              />
            </div>

            {/* Right playful hand-drawn cream spark */}
            <svg
              viewBox="0 0 28 28"
              aria-hidden="true"
              className="mb-14 -ml-1 h-5 w-5 flex-shrink-0 text-[#FFF0DC]"
            >
              <line
                x1="6"
                y1="6"
                x2="18"
                y2="2"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <line
                x1="6"
                y1="14"
                x2="22"
                y2="12"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <line
                x1="6"
                y1="22"
                x2="18"
                y2="24"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </div>

        {/* Asymmetric warm cream curved hill rising behind the product cutouts */}
        <div aria-hidden="true" className="relative z-10 -mt-[86px] h-[86px] w-full">
          <svg
            viewBox="0 0 400 90"
            preserveAspectRatio="none"
            className="block h-full w-full"
          >
            <path
              d="M 0 66 Q 190 -24 400 58 L 400 90 L 0 90 Z"
              fill="#FFF0DC"
            />
          </svg>
        </div>

        {/* Warm cream lower content area */}
        <div className="relative z-20 bg-[#FFF0DC] px-5 pb-6 pt-3 text-[#171313]">
          {/* Tilted black pill tagline */}
          <div className="flex justify-end pr-1">
            <motion.div
              initial={{ opacity: 0, rotate: -4, y: 10 }}
              animate={{ opacity: 1, rotate: -2, y: 0 }}
              transition={{
                delay: 0.2,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block rounded-full bg-[#171313] px-5 py-2.5 shadow-[0_8px_20px_rgba(23,19,19,0.18)]"
            >
              <p className="text-[13px] font-bold leading-tight text-white">
                Everyday Essentials.
              </p>
              <p className="text-[13px] font-extrabold leading-tight text-[#E60023]">
                Better Living.
              </p>
            </motion.div>
          </div>

          {/* Primary Red Shop Now Pill CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.4 }}
            className="mt-5 flex justify-center"
          >
            <Link
              href="/shop"
              className="inline-flex h-12 min-w-[216px] items-center justify-center gap-2 rounded-full bg-[#E60023] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(230,0,35,0.34)] transition-transform active:scale-95"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </Link>
          </motion.div>

          {/* Bottom playful hand-drawn kitchen illustrations */}
          <div
            aria-hidden="true"
            className="mt-6 flex items-center justify-between px-1"
          >
            <svg viewBox="0 0 18 22" className="h-5 w-4 text-[#E60023]">
              <line x1="14" y1="6" x2="5" y2="3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="14" y1="15" x2="4" y2="16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            {/* Cooking pot */}
            <svg viewBox="0 0 40 36" className="h-8 w-8">
              <path d="M10 15h20v12a5 5 0 0 1-5 5H15a5 5 0 0 1-5-5V15Z" fill="#E60023" stroke="#171313" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M12 15c0-3 3.5-5 8-5s8 2 8 5" fill="#E60023" stroke="#171313" strokeWidth="2.4" strokeLinejoin="round" />
              <line x1="18" y1="7" x2="22" y2="7" stroke="#171313" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="5" y1="19" x2="10" y2="19" stroke="#171313" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="30" y1="19" x2="35" y2="19" stroke="#171313" strokeWidth="2.4" strokeLinecap="round" />
            </svg>

            {/* Jar */}
            <svg viewBox="0 0 36 36" className="h-8 w-8">
              <rect x="9" y="12" width="18" height="19" rx="5" fill="#F5B942" stroke="#171313" strokeWidth="2.4" />
              <rect x="11" y="7" width="14" height="5" rx="2" fill="#F5B942" stroke="#171313" strokeWidth="2.4" />
            </svg>

            {/* Bowl */}
            <svg viewBox="0 0 40 36" className="h-8 w-8">
              <path d="M7 16h26c0 9-5.8 14-13 14S7 25 7 16Z" fill="#7B61B8" stroke="#171313" strokeWidth="2.4" strokeLinejoin="round" />
              <ellipse cx="20" cy="16" rx="13" ry="3.5" fill="#C9BCE8" stroke="#171313" strokeWidth="2.4" />
            </svg>

            {/* Cup */}
            <svg viewBox="0 0 38 36" className="h-8 w-8">
              <path d="M9 12h15v13a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6V12Z" fill="#FFFDF8" stroke="#171313" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M24 15h3a4 4 0 0 1 0 8h-3" fill="none" stroke="#171313" strokeWidth="2.4" strokeLinecap="round" />
              <ellipse cx="16.5" cy="12" rx="7.5" ry="2.2" fill="#FFFDF8" stroke="#171313" strokeWidth="2.2" />
            </svg>

            {/* Whisk */}
            <svg viewBox="0 0 36 36" className="h-8 w-8">
              <line x1="8" y1="30" x2="17" y2="21" stroke="#F47A2A" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="8" y1="30" x2="17" y2="21" stroke="#171313" strokeWidth="1.5" strokeLinecap="round" />
              <ellipse cx="22.5" cy="13.5" rx="6" ry="8.5" transform="rotate(42 22.5 13.5)" fill="#F47A2A" fillOpacity="0.85" stroke="#171313" strokeWidth="2.2" />
              <line x1="17" y1="19" x2="28" y2="8" stroke="#171313" strokeWidth="1.8" strokeLinecap="round" />
            </svg>

            <svg viewBox="0 0 18 22" className="h-5 w-4 text-[#E60023]">
              <line x1="4" y1="6" x2="13" y2="3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="4" y1="15" x2="14" y2="16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
