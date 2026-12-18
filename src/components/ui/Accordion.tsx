"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export function AccordionItem({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-ink/15">
      <button className="flex w-full items-center justify-between py-4 text-left" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className="label">{title}</span>
        <span className="relative h-3 w-3" aria-hidden>
          <span className="absolute left-0 top-1/2 h-px w-3 bg-current" />
          <span className={`absolute left-1/2 top-0 h-3 w-px bg-current transition-transform duration-300 ${open ? "scale-y-0" : ""}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
            <div className="pb-5 text-[14px] leading-relaxed text-ink/75">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
