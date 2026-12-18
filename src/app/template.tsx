"use client";

import { motion } from "motion/react";
import { useEffect } from "react";

/** Page transition: content rises in under a quick ink wipe. */
export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] bg-ink"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}>
        {children}
      </motion.div>
    </>
  );
}
