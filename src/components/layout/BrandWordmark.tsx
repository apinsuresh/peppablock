"use client";

import React from "react";
import { motion } from "framer-motion";

interface BrandWordmarkProps {
  className?: string;
}

export function BrandWordmark({ className = "" }: BrandWordmarkProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
      className={`inline-flex select-none items-center ${className}`}
    >
      <svg
        viewBox="0 0 180 48"
        className="h-[30px] w-auto md:h-[34px]"
        role="img"
        aria-label="Kaayaa"
      >
        <defs>
          <linearGradient
            id="kaayaa-wordmark-gradient"
            x1="0%"
            y1="50%"
            x2="100%"
            y2="50%"
          >
            <stop offset="0%" stopColor="#D71920" />
            <stop offset="48%" stopColor="#C40D15" />
            <stop offset="76%" stopColor="#E65A60" />
            <stop offset="100%" stopColor="#F29EA2" />
          </linearGradient>
        </defs>

        {/* Stylized geometric K with crisp diagonal cut matching reference */}
        <g fill="url(#kaayaa-wordmark-gradient)">
          {/* Vertical stem */}
          <rect x="6" y="7" width="4.4" height="33" rx="1" />
          {/* Diagonal arms slightly offset from stem */}
          <polygon points="12.5,24.5 28.5,7 34.2,7 16.5,26.2" />
          <polygon points="14.5,22.8 34.5,40 28.2,40 12.2,26" />
        </g>

        {/* Clean lowercase 'aayaa' */}
        <text
          x="37"
          y="39.5"
          fill="url(#kaayaa-wordmark-gradient)"
          fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
          fontSize="43"
          fontWeight="400"
          letterSpacing="-1.2"
        >
          aayaa
        </text>
      </svg>
    </motion.span>
  );
}
