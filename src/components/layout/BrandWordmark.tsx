"use client";

import React from "react";
import { motion } from "framer-motion";

interface BrandWordmarkProps {
  className?: string;
}

const LETTERS = [
  { char: "P", bold: true },
  { char: "E", bold: true },
  { char: "P", bold: true },
  { char: "P", bold: true },
  { char: "A", bold: true },
  { char: "B", bold: false },
  { char: "L", bold: false },
  { char: "O", bold: false },
  { char: "C", bold: false },
  { char: "K", bold: false },
];

export function BrandWordmark({ className = "" }: BrandWordmarkProps) {
  return (
    <motion.span
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className={`group relative inline-flex select-none items-center gap-2 ${className}`}
    >
      {/* Signature Red Block Mark */}
      <motion.span
        variants={{
          hidden: { scale: 0, rotate: -45, opacity: 0 },
          visible: {
            scale: 1,
            rotate: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 420, damping: 24 },
          },
          hover: {
            rotate: 90,
            transition: { type: "spring", stiffness: 360, damping: 20 },
          },
        }}
        className="relative inline-block h-[9px] w-[9px] flex-shrink-0 rounded-[2px] bg-[#D71920]"
        aria-hidden="true"
      >
        <motion.span
          animate={{ opacity: [0.45, 0, 0.45], scale: [1, 1.85, 1] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-[2px] bg-[#D71920]"
        />
      </motion.span>

      {/* Kinetic Staggered Wordmark */}
      <span className="relative inline-flex items-baseline overflow-hidden py-0.5 text-[16px] leading-none tracking-[0.16em] text-[#252525] md:text-[18px] md:tracking-[0.18em]">
        {LETTERS.map((letter, idx) => (
          <motion.span
            key={`${letter.char}-${idx}`}
            variants={{
              hidden: { y: 12, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: {
                  delay: 0.04 + idx * 0.028,
                  duration: 0.36,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className={letter.bold ? "font-extrabold" : "font-medium"}
          >
            {letter.char}
          </motion.span>
        ))}

        {/* Subtle editorial red hairline sweep on hover */}
        <motion.span
          variants={{
            hidden: { scaleX: 0 },
            visible: { scaleX: 0 },
            hover: {
              scaleX: 1,
              transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#D71920]"
          aria-hidden="true"
        />
      </span>
    </motion.span>
  );
}
