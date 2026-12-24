"use client";

import React from "react";
import { motion } from "framer-motion";

interface RedSeaFlowProps {
  /** Compact hairline wave for section dividers, or fuller ribbon for hero transitions. */
  variant?: "ribbon" | "subtle";
  /** Background color below the wave so it blends seamlessly. */
  className?: string;
}

export function RedSeaFlow({
  variant = "ribbon",
  className = "",
}: RedSeaFlowProps) {
  const heightClass = variant === "ribbon" ? "h-14 md:h-20" : "h-7 md:h-9";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden bg-brand-white md:bg-[#050505] ${heightClass} ${className}`}
    >
      {/* Back slow wave layer */}
      <motion.div
        className="absolute inset-y-0 left-0 flex w-[200%]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[0, 1].map((idx) => (
          <svg
            key={`back-${idx}`}
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-1/2 flex-shrink-0"
          >
            <path
              d="M0,64 C180,18 360,108 540,64 C720,20 900,106 1080,62 C1260,18 1350,86 1440,64 L1440,120 L0,120 Z"
              fill="#D71920"
              fillOpacity="0.08"
            />
          </svg>
        ))}
      </motion.div>

      {/* Middle flowing wave layer */}
      <motion.div
        className="absolute inset-y-0 left-0 flex w-[200%]"
        animate={{ x: ["-50%", "0%"] }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[0, 1].map((idx) => (
          <svg
            key={`mid-${idx}`}
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-1/2 flex-shrink-0"
          >
            <path
              d="M0,74 C240,118 480,26 720,72 C960,118 1200,28 1440,74 L1440,120 L0,120 Z"
              fill="#D71920"
              fillOpacity="0.14"
            />
          </svg>
        ))}
      </motion.div>

      {/* Front crisp red sea crest line */}
      <motion.div
        className="absolute inset-y-0 left-0 flex w-[200%]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 9.5,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[0, 1].map((idx) => (
          <svg
            key={`front-${idx}`}
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-1/2 flex-shrink-0"
          >
            <path
              d="M0,84 C200,44 400,112 620,78 C840,44 1060,112 1260,80 C1350,65 1400,76 1440,84"
              fill="none"
              stroke="#D71920"
              strokeWidth="2.5"
              strokeOpacity="0.55"
            />
          </svg>
        ))}
      </motion.div>
    </div>
  );
}
