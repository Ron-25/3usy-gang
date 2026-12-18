"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ProductImage } from "@/lib/types";
import { useEscape, useScrollLock } from "@/lib/hooks";
import { cn } from "@/lib/format";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* Mobile / tablet: swipe carousel */}
      <div className="relative lg:hidden">
        <div
          ref={track}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          onScroll={(e) => {
            const el = e.currentTarget;
            setActive(Math.round(el.scrollLeft / el.clientWidth));
          }}
        >
          {images.map((img, i) => (
            <button key={img.src} className="relative aspect-[3/4] w-full shrink-0 snap-center bg-ash" onClick={() => setZoomIndex(i)} aria-label={`Zoom image ${i + 1} of ${name}`}>
              <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-cover" loading={i === 0 ? "eager" : "lazy"} />
            </button>
          ))}
        </div>
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              aria-label={`Show image ${i + 1}`}
              onClick={() => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" })}
              className={cn("h-[3px] transition-all duration-500", i === active ? "w-8 bg-ink" : "w-4 bg-ink/30")}
            />
          ))}
        </div>
      </div>

      {/* Desktop: editorial stack */}
      <div className="hidden gap-1 lg:grid lg:grid-cols-2">
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setZoomIndex(i)}
            className={cn("group relative cursor-zoom-in overflow-hidden bg-ash", i === 0 ? "col-span-2 aspect-[4/5]" : "aspect-[3/4]", images.length === 2 && i === 1 && "col-span-2 aspect-[4/5]")}
            aria-label={`Zoom image ${i + 1} of ${name}`}
          >
            <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : undefined} />
            <span className="label absolute bottom-4 left-4 text-ink/60">
              {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      <ZoomViewer images={images} index={zoomIndex} onIndex={setZoomIndex} name={name} />
    </>
  );
}

function ZoomViewer({ images, index, onIndex, name }: { images: ProductImage[]; index: number | null; onIndex: (i: number | null) => void; name: string }) {
  const open = index !== null;
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  useScrollLock(open);
  useEscape(() => onIndex(null), open);
  const go = (d: number) => {
    if (index === null) return;
    setZoomed(false);
    onIndex((index + d + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[85] flex flex-col bg-bone"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} image viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="px-gutter flex h-14 items-center justify-between">
            <span className="label tabular-nums text-ink/60">
              {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <span className="label hidden text-ink/60 sm:block">{zoomed ? "Move to explore · click to zoom out" : "Click image to zoom"}</span>
            <button onClick={() => onIndex(null)} className="label link-u" autoFocus>
              Close
            </button>
          </div>
          <div
            className={cn("relative flex-1 overflow-hidden", zoomed ? "cursor-zoom-out" : "cursor-zoom-in")}
            onClick={() => setZoomed((z) => !z)}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
            }}
            onTouchMove={(e) => {
              const t = e.touches[0];
              const r = e.currentTarget.getBoundingClientRect();
              setOrigin(`${((t.clientX - r.left) / r.width) * 100}% ${((t.clientY - r.top) / r.height) * 100}%`);
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: zoomed ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}>
                  <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" quality={85} className="object-contain" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          {images.length > 1 && (
            <div className="px-gutter flex h-20 items-center justify-between gap-4">
              <button onClick={() => go(-1)} className="label link-u">← Prev</button>
              <div className="flex gap-2">
                {images.map((img, i) => (
                  <button key={img.src} onClick={() => { setZoomed(false); onIndex(i); }} className={cn("relative h-14 w-11 overflow-hidden bg-ash transition-opacity", i === index ? "opacity-100 outline outline-1 outline-ink" : "opacity-50 hover:opacity-100")} aria-label={`Image ${i + 1}`}>
                    <Image src={img.src} alt="" fill sizes="44px" className="object-cover" />
                  </button>
                ))}
              </div>
              <button onClick={() => go(1)} className="label link-u">Next →</button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
