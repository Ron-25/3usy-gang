"use client";

import type { Product, Size } from "@/lib/types";
import { sizeInStock, lowStock } from "@/lib/catalog";
import { cn } from "@/lib/format";
import { useUI } from "@/store/ui";

export function SizeSelector({ product, value, onChange, error }: { product: Product; value: Size | null; onChange: (s: Size) => void; error?: boolean }) {
  const openSizeGuide = useUI((s) => s.openSizeGuide);
  if (product.sizes.length === 1 && product.sizes[0] === "OS") {
    return <p className="label text-ink/60">One size — adjustable</p>;
  }
  return (
    <fieldset>
      <div className="flex items-center justify-between">
        <legend className={cn("label", error ? "text-[#b3261e]" : "text-ink/60")}>{error ? "Select a size" : "Size"}</legend>
        <button type="button" onClick={() => openSizeGuide(product.sizeChart)} className="label link-u">
          Size guide
        </button>
      </div>
      <div className="mt-3 grid grid-cols-6 gap-1.5">
        {product.sizes.map((s) => {
          const available = sizeInStock(product, s);
          const selected = value === s;
          return (
            <button
              key={s}
              type="button"
              disabled={!available}
              onClick={() => onChange(s)}
              aria-pressed={selected}
              aria-label={`Size ${s}${available ? "" : ", sold out"}`}
              className={cn(
                "relative h-11 border text-[13px] transition-colors duration-200",
                selected ? "border-ink bg-ink text-bone" : "border-ink/20 hover:border-ink",
                !available && "cursor-not-allowed text-ink/30 hover:border-ink/20",
              )}
            >
              {s}
              {!available && <span aria-hidden className="absolute left-1/2 top-1/2 h-px w-[70%] -translate-x-1/2 -translate-y-1/2 -rotate-[24deg] bg-ink/30" />}
            </button>
          );
        })}
      </div>
      {value && lowStock(product, value) && <p className="label mt-2 text-ink/70">Only {product.stock[value]} left in {value}</p>}
    </fieldset>
  );
}
