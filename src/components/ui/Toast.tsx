"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Toast() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-24 left-1/2 z-[60] flex max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full bg-brand-charcoal px-4 py-2.5 text-xs font-medium text-brand-white shadow-lg md:bottom-6 md:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-brand-red" />
          <span className="truncate">{toast.text}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
