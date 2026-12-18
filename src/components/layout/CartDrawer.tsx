"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Overlay } from "@/components/ui/Overlay";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useCart, cartTotals } from "@/store/cart";
import { getProductById, getBestSellers } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { site } from "@/data/content";
import { useHydrated } from "@/lib/hooks";
import { QtyStepper } from "@/components/product/QtyStepper";

export function CartDrawer() {
  const { lines, isOpen, close, setQty, remove, add } = useCart();
  const hydrated = useHydrated();
  const safeLines = hydrated ? lines : [];
  const { subtotal, count } = cartTotals(safeLines);
  const remaining = Math.max(0, site.freeShippingThreshold - subtotal);
  const progress = Math.min(1, subtotal / site.freeShippingThreshold);
  const upsell = getBestSellers(12).filter((p) => !safeLines.some((l) => l.productId === p.id) && p.sizes.includes("OS")).slice(0, 2);

  return (
    <Overlay open={isOpen} onClose={close} side="right" label="Shopping bag" className="bg-bone text-ink">
      <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
        <h2 className="font-display text-xl">
          Bag <sup className="label align-super !text-[11px]">{count}</sup>
        </h2>
        <button onClick={close} className="label link-u" data-autofocus>
          Close
        </button>
      </div>

      {safeLines.length === 0 ? (
        <div className="flex flex-1 flex-col items-start justify-between p-6">
          <div>
            <p className="font-display text-3xl leading-[0.9]">Your bag
              <br />is empty.</p>
            <p className="mt-4 max-w-xs text-sm text-ink/65">Drop 01 is live. Pieces are made in single runs and don&apos;t come back.</p>
          </div>
          <ButtonLink href="/collections/drop-01" onClick={close} className="w-full">
            Explore the drop
          </ButtonLink>
        </div>
      ) : (
        <>
          <div className="border-b border-ink/10 px-6 py-4">
            <p className="label text-ink/70">
              {remaining > 0 ? <>You&apos;re {formatPrice(remaining)} away from free shipping</> : <>Free shipping unlocked</>}
            </p>
            <div className="mt-2 h-[2px] w-full bg-ink/10">
              <motion.div className="h-full bg-ink" initial={false} animate={{ width: `${progress * 100}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
            </div>
          </div>

          <ul className="flex-1 overflow-y-auto px-6">
            <AnimatePresence initial={false}>
              {safeLines.map((l) => {
                const p = getProductById(l.productId);
                if (!p) return null;
                return (
                  <motion.li
                    key={`${l.productId}-${l.size}`}
                    layout
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-4 overflow-hidden border-b border-ink/10 py-5"
                  >
                    <Link href={`/product/${p.slug}`} onClick={close} className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-ash">
                      <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="96px" className="object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-3">
                        <Link href={`/product/${p.slug}`} onClick={close} className="text-[14px] leading-tight hover:underline">
                          {p.name}
                        </Link>
                        <span className="text-[14px] tabular-nums">{formatPrice(p.price * l.quantity)}</span>
                      </div>
                      <p className="label mt-1.5 text-ink/60">
                        {p.color.name} / {l.size === "OS" ? "One size" : l.size}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <QtyStepper
                          value={l.quantity}
                          max={Math.min(10, p.stock[l.size] ?? 0)}
                          onChange={(n) => setQty(l.productId, l.size, n)}
                          label={p.name}
                        />
                        <button onClick={() => remove(l.productId, l.size)} className="label link-u text-ink/60">
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>

            {upsell.length > 0 && (
              <li className="py-6">
                <p className="label mb-3 text-ink/60">Complete the look</p>
                <div className="grid grid-cols-2 gap-3">
                  {upsell.map((p) => (
                    <div key={p.id} className="group">
                      <Link href={`/product/${p.slug}`} onClick={close} className="relative block aspect-square overflow-hidden bg-ash">
                        <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="200px" className="object-cover" />
                      </Link>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[12px] leading-tight">{p.name}</span>
                      </div>
                      <button onClick={() => add({ productId: p.id, slug: p.slug, size: "OS" })} className="label link-u mt-1">
                        + Add {formatPrice(p.price)}
                      </button>
                    </div>
                  ))}
                </div>
              </li>
            )}
          </ul>

          <div className="border-t border-ink/10 bg-bone px-6 pb-6 pt-5">
            <div className="flex items-baseline justify-between">
              <span className="label">Subtotal</span>
              <span className="text-lg tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <p className="label mt-1 text-ink/60">Shipping & taxes calculated at checkout</p>
            <div className="mt-5 grid gap-2">
              <ButtonLink href="/checkout" onClick={close} className="w-full">
                Checkout
              </ButtonLink>
              <Button variant="outline" onClick={close} className="w-full">
                Continue shopping
              </Button>
            </div>
          </div>
        </>
      )}
    </Overlay>
  );
}
