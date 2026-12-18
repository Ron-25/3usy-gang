"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product, Size } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { isSoldOut, lowStock } from "@/lib/catalog";
import { useCart } from "@/store/cart";
import { Button } from "@/components/ui/Button";
import { AccordionItem } from "@/components/ui/Accordion";
import { SizeSelector } from "./SizeSelector";
import { WishlistButton } from "./WishlistButton";
import { site } from "@/data/content";

export function ProductInfo({ product }: { product: Product }) {
  const [size, setSize] = useState<Size | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const soldOut = isSoldOut(product);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleAdd = () => {
    if (!size) {
      setError(true);
      ctaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    add({ productId: product.id, slug: product.slug, size });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="lg:sticky lg:top-[calc(var(--header-h)+56px)]">
      <div className="flex items-start justify-between gap-4">
        <p className="label text-ink/60">{product.badge ?? product.category}</p>
        <WishlistButton productId={product.id} name={product.name} withLabel />
      </div>
      <h1 className="font-display mt-5 text-[clamp(30px,3.1vw,47px)]">{product.name}</h1>
      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-xl tabular-nums">{formatPrice(product.price)}</span>
        {product.compareAtPrice && <s className="text-ink/60">{formatPrice(product.compareAtPrice)}</s>}
        <span className="label text-ink/60">Tax included</span>
      </div>

      <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/75">{product.description}</p>

      <div className="mt-8">
        <p className="label text-ink/60">Colour — <span className="text-ink">{product.color.name}</span></p>
        <div className="mt-3 flex gap-2">
          <span role="img" className="flex h-11 w-11 items-center justify-center border border-ink" aria-label={`Colour ${product.color.name}, selected`}>
            <span className="h-7 w-7 border border-ink/10" style={{ background: product.color.hex }} />
          </span>
        </div>
      </div>

      <div className="mt-8">
        <SizeSelector product={product} value={size} onChange={(s) => { setSize(s); setError(false); }} error={error} />
      </div>

      <div ref={ctaRef} className="mt-6 grid grid-cols-[1fr_auto] gap-2">
        <Button onClick={handleAdd} disabled={soldOut} className="h-14 w-full">
          {soldOut ? "Sold out" : added ? "Added to bag ✓" : `Add to bag — ${formatPrice(product.price)}`}
        </Button>
        <div className="flex h-14 w-14 items-center justify-center border border-ink/20">
          <WishlistButton productId={product.id} name={product.name} className="h-full w-full justify-center" />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        <p className="label flex items-center gap-2 text-ink/60">
          <span className={`inline-block h-1.5 w-1.5 ${soldOut ? "bg-ink/30" : lowStock(product) ? "bg-[#d97706]" : "bg-[#3f8f3a]"}`} />
          {soldOut ? "Out of stock" : lowStock(product) ? "Low stock — ships in 24h" : "In stock — ships in 24h"}
        </p>
        <p className="label text-ink/60">Free shipping over {formatPrice(site.freeShippingThreshold)}</p>
      </div>

      <div className="mt-10 border-t border-ink/15">
        <AccordionItem title="Details" defaultOpen>
          <ul className="space-y-1.5">
            {product.details.map((d) => (
              <li key={d} className="flex gap-3"><span className="text-ink/30">—</span>{d}</li>
            ))}
          </ul>
        </AccordionItem>
        <AccordionItem title="Fit">{product.fit}</AccordionItem>
        <AccordionItem title="Composition & care">
          <p>{product.composition}{product.gsm ? ` · ${product.gsm} GSM` : ""}</p>
          <p className="mt-2">Machine wash cold, inside out. Hang dry. Do not tumble dry. Iron on reverse.</p>
        </AccordionItem>
        <AccordionItem title="Shipping & returns">
          Orders ship within 24 hours from our studio. Free worldwide shipping on orders over {formatPrice(site.freeShippingThreshold)}. Returns accepted within 30 days, unworn with tags.
        </AccordionItem>
      </div>

      {/* Mobile sticky add-to-bag */}
      <AnimatePresence>
        {showBar && !soldOut && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-ink/10 bg-bone/95 px-4 py-3 backdrop-blur lg:hidden"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px]">{product.name}</p>
              <p className="label text-ink/60">{size ? `Size ${size}` : "Select size"} · {formatPrice(product.price)}</p>
            </div>
            <Button onClick={handleAdd} className="h-11 px-5">{added ? "Added ✓" : "Add to bag"}</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
