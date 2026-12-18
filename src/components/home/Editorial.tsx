"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { LineReveal, Reveal } from "@/components/ui/Reveal";

export function Editorial() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"]);

  return (
    <section ref={ref} className="grain relative isolate flex min-h-[115svh] items-end overflow-hidden bg-ink text-paper" aria-labelledby="campaign-title">
      <motion.div className="absolute inset-[-14%_0] -z-10" style={{ y }}>
        <Image src="/images/campaigns/concrete-stairs.webp" alt="A faceless figure in an oversized hoodie on monumental concrete stairs" fill sizes="100vw" className="object-cover object-[30%_50%] md:object-center" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(11,11,11,0.7),rgba(11,11,11,0)_60%)]" />
      <div className="px-gutter grid w-full gap-10 pb-16 sm:pb-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="label text-paper/70">Campaign — FW26 — “Anonymous”</p>
          </Reveal>
          <h2 id="campaign-title" className="font-display mt-6 text-[clamp(45px,8.1vw,136px)]">
            <LineReveal lines={["No faces.", "Only form."]} />
          </h2>
        </div>
        <Reveal delay={0.15} className="self-end lg:col-span-3 lg:col-start-10">
          <p className="text-[15px] leading-relaxed text-paper/80">
            3usy Gang was never about who wears it. We cast no faces for FW26 — just silhouette, weight and concrete. The clothes carry the attitude.
          </p>
          <Link href="/about" className="label link-u mt-6 inline-block">
            Read the story →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
