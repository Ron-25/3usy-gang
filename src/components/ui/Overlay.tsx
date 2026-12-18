"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { useEscape, useScrollLock } from "@/lib/hooks";
import { cn } from "@/lib/format";

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Accessible overlay primitive: side drawer or centered modal.
 * Handles scroll lock, Escape, focus trap-lite and restores focus.
 */
export function Overlay({
  open,
  onClose,
  children,
  side = "right",
  label,
  className,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  side?: "right" | "left" | "top" | "center";
  label: string;
  className?: string;
}) {
  useScrollLock(open);
  useEscape(onClose, open);
  const panel = useRef<HTMLDivElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      prevFocus.current = document.activeElement as HTMLElement;
      const t = setTimeout(() => {
        const el = panel.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panel.current?.querySelector<HTMLElement>("input, button, a");
        el?.focus({ preventScroll: true });
      }, 80);
      return () => clearTimeout(t);
    } else prevFocus.current?.focus?.({ preventScroll: true });
  }, [open]);

  const variants = {
    right: { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } },
    left: { initial: { x: "-100%" }, animate: { x: 0 }, exit: { x: "-100%" } },
    top: { initial: { y: "-100%" }, animate: { y: 0 }, exit: { y: "-100%" } },
    center: { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 24 } },
  }[side];

  const pos = {
    right: "right-0 top-0 h-dvh w-full sm:w-[460px]",
    left: "left-0 top-0 h-dvh w-full sm:w-[420px]",
    top: "inset-x-0 top-0 max-h-dvh",
    center: "left-1/2 top-1/2 max-h-[92dvh] w-[min(94vw,880px)] -translate-x-1/2 -translate-y-1/2",
  }[side];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={label}>
          <motion.button
            aria-label="Close"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
          />
          <div className={cn("absolute", pos)}>
            <motion.div
              ref={panel}
              className={cn("relative flex h-full flex-col overflow-hidden", className)}
              {...variants}
              transition={{ duration: side === "center" ? 0.5 : 0.75, ease: EASE }}
            >
              {children}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
