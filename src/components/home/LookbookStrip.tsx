"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { getLooks } from "@/lib/catalog";
import { cn } from "@/lib/format";

export function LookbookStrip() {
  const looks = getLooks();
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const scrollBy = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-ink py-24 text-bone sm:py-32" aria-labelledby="lookbook-title">
      <div className="px-gutter flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label text-bone/60">Lookbook — FW26</p>
          <h2 id="lookbook-title" className="font-display mt-4 text-[clamp(30px,4.3vw,69px)]">Six looks</h2>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => scrollBy(-1)} className="label link-u" aria-label="Previous looks">← Prev</button>
          <button onClick={() => scrollBy(1)} className="label link-u" aria-label="Next looks">Next →</button>
          <Link href="/lookbook" className="label link-u">Full lookbook</Link>
        </div>
      </div>

      <div
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
        }}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)]"
      >
        {looks.map((look, i) => (
          <motion.div
            key={look.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
            className={cn("shrink-0 snap-start", i % 2 === 0 ? "w-[78vw] sm:w-[44vw] lg:w-[30vw]" : "w-[66vw] sm:w-[36vw] lg:w-[24vw] lg:mt-24")}
          >
            <Link href={`/lookbook#look-${look.index}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-carbon">
                <Image src={look.image.src} alt={look.image.alt} fill sizes="(min-width:1024px) 30vw, 78vw" className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
                <span className="label absolute bottom-4 left-4 translate-y-2 bg-bone px-3 py-2 text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  Shop the look ({look.productSlugs.length})
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <p className="font-display text-xl">
                  <span className="label mr-3 align-middle text-bone/60">{look.index}</span>
                  {look.title}
                </p>
                <p className="label text-bone/60">{look.location}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="px-gutter mt-12">
        <div className="h-px w-full bg-bone/15">
          <div className="h-px bg-bone transition-[width] duration-200" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}
