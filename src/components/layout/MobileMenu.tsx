"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { site, categories } from "@/data/content";
import { useUI } from "@/store/ui";
import { useScrollLock, useEscape } from "@/lib/hooks";

const EASE = [0.76, 0, 0.24, 1] as const;

export function MobileMenu() {
  const { menuOpen, setMenu } = useUI();
  const pathname = usePathname();
  useScrollLock(menuOpen);
  useEscape(() => setMenu(false), menuOpen);
  useEffect(() => setMenu(false), [pathname, setMenu]);

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col bg-ink pt-[calc(var(--header-h)+8px)] text-bone lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <nav className="px-gutter flex-1 overflow-y-auto pb-10 pt-6" aria-label="Mobile">
            <ul>
              {[{ label: "Home", href: "/" }, ...site.nav].map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-bone/10">
                  <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.05 }}>
                    <Link href={item.href} className="flex items-baseline justify-between py-3">
                      <span className="font-display text-[9vw] sm:text-3xl">{item.label}</span>
                      <span className="label text-bone/60">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div className="mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <p className="label mb-4 text-bone/60">Shop by category</p>
              <div className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)]">
                {categories.map((c) => (
                  <Link key={c.slug} href={`/shop/${c.slug}`} className="relative aspect-[3/4] w-32 shrink-0 overflow-hidden bg-carbon">
                    <Image src={c.image.src} alt={c.image.alt} fill sizes="128px" className="object-cover opacity-80" />
                    <span className="label absolute bottom-2 left-2">{c.name}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-10 flex gap-6">
                <Link href="/wishlist" className="label link-u">Saved</Link>
                <Link href="/contact" className="label link-u">Contact</Link>
                {site.social.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="label link-u text-bone/60">
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
