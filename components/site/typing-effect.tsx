"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function TypingEffect({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % phrases.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, [phrases.length]);

  return (
    <span className="inline-flex min-h-7 items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={phrases[index]}
          className="gradient-text animate-shimmer font-semibold"
          initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
          transition={{ duration: 0.45 }}
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
