"use client";

import { motion } from "framer-motion";

export function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-[0.22]" />
      <div className="noise-mask absolute inset-x-0 top-0 h-[70vh] opacity-60" />
      <motion.div
        className="absolute left-[8%] top-20 size-72 rounded-full bg-teal-400/20 blur-3xl"
        animate={{ x: [0, 28, -16, 0], y: [0, 18, 34, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[4%] top-48 size-80 rounded-full bg-sky-400/18 blur-3xl"
        animate={{ x: [0, -22, 16, 0], y: [0, 30, -12, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 left-1/3 size-72 rounded-full bg-violet-400/12 blur-3xl"
        animate={{ x: [0, 34, -24, 0], y: [0, -20, 26, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
