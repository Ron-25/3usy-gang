"use client";

import { ArtDirectedImage } from "@/components/ui/ArtDirectedImage";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { LineReveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="grain relative h-[calc(100svh-32px)] min-h-[620px] overflow-hidden bg-ink text-paper" aria-label="Drop 01 — Built Different">
      <motion.div className="absolute inset-0" style={{ y }}>
        <motion.div className="absolute inset-0" initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease: EASE }}>
          <ArtDirectedImage
            priority
            desktop={{ src: "/images/campaigns/hero-garage.webp", width: 1536, height: 864 }}
            mobile={{ src: "/images/campaigns/hero-garage-portrait.webp", width: 864, height: 1536 }}
            alt="Faceless figures in oversized black streetwear under a single light in an underground garage"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(to_top,rgba(11,11,11,0.78),rgba(11,11,11,0))]" />

      <motion.div style={{ opacity: fade }} className="px-gutter relative flex h-full flex-col justify-end pb-[max(28px,4vh)] pt-[calc(var(--header-h)+40px)]">
        <motion.div className="label mb-auto flex justify-between pt-6 text-paper/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }}>
          <span>Drop 01 / FW26</span>
          <span className="hidden sm:inline">Level B3 — 02:14 AM</span>
          <span>12.12.26</span>
        </motion.div>

        <div className="grid items-end gap-8 lg:grid-cols-12">
          <h1 className="font-display text-[clamp(56px,11vw,200px)] lg:col-span-9">
            <LineReveal lines={["Built", "Different."]} delay={0.45} immediate />
          </h1>
          <motion.div
            className="flex flex-col gap-6 lg:col-span-3 lg:items-end lg:pb-[1.2vw] lg:text-right"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1 }}
          >
            <p className="max-w-[300px] text-[14px] leading-relaxed text-paper/75">
              Heavyweight fleece, ripstop cargo and fractured prints. One run. When it&apos;s gone, it&apos;s gone.
            </p>
            <div className="flex flex-wrap items-center gap-5 lg:justify-end">
              <ButtonLink href="/collections/drop-01" variant="inverse" className="h-14 px-9">
                Explore the drop
              </ButtonLink>
              <Link href="/lookbook" className="label link-u">
                Lookbook
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
