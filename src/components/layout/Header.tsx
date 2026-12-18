"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/data/content";
import { Wordmark } from "./Wordmark";
import { useCart, cartTotals } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useHydrated } from "@/lib/hooks";
import { cn } from "@/lib/format";

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lines = useCart((s) => s.lines);
  const openCart = useCart((s) => s.open);
  const wish = useWishlist((s) => s.ids.length);
  const { setMenu, setSearch, menuOpen } = useUI();
  // Sits under the 32px announcement bar, then docks to the top as it scrolls away.
  const { scrollY } = useScroll();
  const top = useTransform(scrollY, [0, 32], [32, 0], { clamp: true });

  const overHero = pathname === "/" || pathname === "/lookbook" || pathname.startsWith("/collections/");
  const transparent = overHero && !scrolled && !menuOpen;
  const count = hydrated ? cartTotals(lines).count : 0;

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 400 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y <= 400) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      style={{ top: menuOpen ? 0 : top }}
      className={cn(
        "fixed inset-x-0 z-50 transition-[background-color,color,border-color] duration-500",
        transparent ? "border-b border-transparent text-paper" : "border-b border-ink/10 bg-bone/92 text-ink backdrop-blur-md",
      )}
      animate={{ y: hidden && !menuOpen ? "-140%" : "0%" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="px-gutter grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center">
        {/* Left */}
        <div className="flex items-center gap-7">
          <button
            className="-ml-2 flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenu(!menuOpen)}
          >
            <span className="relative block h-3 w-6">
              <span className={cn("absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500", menuOpen && "translate-y-[5px] rotate-45")} />
              <span className={cn("absolute bottom-0 left-0 h-[1.5px] bg-current transition-all duration-500", menuOpen ? "w-full -translate-y-[5.5px] -rotate-45" : "w-4")} />
            </span>
          </button>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="label link-u py-1 !text-[11px]"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center */}
        <Link href="/" className="text-[20px] sm:text-[22px]" aria-label="3usy Gang — home">
          <Wordmark />
        </Link>

        {/* Right */}
        <div className="flex items-center justify-end gap-1 sm:gap-5">
          <button onClick={() => setSearch(true)} className="label link-u hidden py-1 !text-[11px] sm:block">
            Search
          </button>
          <button onClick={() => setSearch(true)} className="flex h-10 w-10 items-center justify-center sm:hidden" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 21 21" />
            </svg>
          </button>
          <Link href="/wishlist" className="label link-u hidden py-1 !text-[11px] md:block">
            Saved{hydrated && wish > 0 ? ` (${wish})` : ""}
          </Link>
          <button onClick={openCart} className="label link-u py-1 !text-[11px]" aria-label={`Open bag, ${count} items`}>
            Bag <span className="tabular-nums">({count})</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
