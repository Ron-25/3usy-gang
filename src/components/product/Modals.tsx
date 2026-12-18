"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Overlay } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { useUI } from "@/store/ui";
import { useCart } from "@/store/cart";
import { getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { SizeSelector } from "./SizeSelector";
import { sizeCharts } from "./sizeCharts";
import type { Product, Size } from "@/lib/types";

export function QuickAddModal() {
  const slug = useUI((s) => s.quickAddSlug);
  const close = () => useUI.getState().openQuickAdd(null);
  const product = slug ? getProduct(slug) : undefined;
  return (
    <Overlay open={!!product} onClose={close} side="center" label={product ? `Quick add ${product.name}` : "Quick add"} className="bg-bone text-ink">
      {product && <QuickAddBody key={product.slug} product={product} close={close} />}
    </Overlay>
  );
}

function QuickAddBody({ product, close }: { product: Product; close: () => void }) {
  const add = useCart((s) => s.add);
  const [size, setSize] = useState<Size | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [error, setError] = useState(false);
  return (
        <div className="grid max-h-[92dvh] overflow-y-auto sm:grid-cols-2">
          <div className="relative aspect-[4/5] bg-ash sm:aspect-auto">
            <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="(min-width:640px) 440px, 94vw" className="object-cover" />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <p className="label text-ink/60">{product.badge ?? "Quick add"}</p>
              <button onClick={close} className="label link-u">Close</button>
            </div>
            <h2 className="font-display mt-4 text-2xl">{product.name}</h2>
            <p className="mt-2 text-lg tabular-nums">{formatPrice(product.price)}</p>
            <p className="label mt-4 flex items-center gap-2 text-ink/60">
              <span className="inline-block h-3 w-3 border border-ink/20" style={{ background: product.color.hex }} /> {product.color.name}
            </p>
            <div className="mt-6">
              <SizeSelector product={product} value={size} onChange={(s) => { setSize(s); setError(false); }} error={error} />
            </div>
            <div className="mt-auto grid gap-2 pt-8">
              <Button
                data-autofocus
                onClick={() => {
                  if (!size) return setError(true);
                  add({ productId: product.id, slug: product.slug, size });
                  close();
                }}
                className="w-full"
              >
                Add to bag — {formatPrice(product.price)}
              </Button>
              <Link href={`/product/${product.slug}`} onClick={close} className="label link-u mx-auto mt-2">
                View full details
              </Link>
            </div>
          </div>
        </div>
  );
}

export function SizeGuideModal() {
  const chart = useUI((s) => s.sizeGuide);
  const close = () => useUI.getState().openSizeGuide(null);
  const data = chart ? sizeCharts[chart] : null;
  return (
    <Overlay open={!!data} onClose={close} side="right" label="Size guide" className="bg-bone text-ink">
      {data && (
        <div className="flex h-full flex-col overflow-y-auto">
          <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
            <h2 className="font-display text-xl">Size guide</h2>
            <button onClick={close} className="label link-u" data-autofocus>Close</button>
          </div>
          <div className="p-6">
            <p className="label text-ink/60">{data.title} · {data.unit}</p>
            <table className="mt-5 w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-ink">
                  {data.headers.map((h) => (
                    <th key={h} scope="col" className="label py-3 pr-2 font-normal">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.rows.map((r) => (
                  <tr key={r[0]} className="border-b border-ink/10">
                    {r.map((c, i) => (
                      <td key={i} className="py-3 pr-2 tabular-nums">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-sm text-ink/65">{data.note}</p>
            <div className="mt-10 border-t border-ink/10 pt-6">
              <p className="label">How to measure</p>
              <ul className="mt-4 space-y-3 text-sm text-ink/70">
                <li><span className="label mr-2 text-ink">A</span>Chest — lay flat, measure armpit to armpit.</li>
                <li><span className="label mr-2 text-ink">B</span>Length — from the highest shoulder point to the hem.</li>
                <li><span className="label mr-2 text-ink">C</span>Inseam — crotch seam to the bottom of the leg.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </Overlay>
  );
}
