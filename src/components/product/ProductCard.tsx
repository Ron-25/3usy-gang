"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatPrice, cn } from "@/lib/format";
import { isSoldOut, lowStock } from "@/lib/catalog";
import { WishlistButton } from "./WishlistButton";
import { useUI } from "@/store/ui";

export function ProductCard({ product, priority = false, sizes = "(min-width:1024px) 25vw, 50vw", index }: { product: Product; priority?: boolean; sizes?: string; index?: number }) {
  const openQuickAdd = useUI((s) => s.openQuickAdd);
  const soldOut = isSoldOut(product);
  const low = !soldOut && lowStock(product);

  return (
    <article className="group relative">
      <div className="relative">
      <Link href={`/product/${product.slug}`} className="block" aria-label={`${product.name}, ${formatPrice(product.price)}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-ash">
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            className="object-cover transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] [@media(hover:hover)]:group-hover:opacity-0"
          />
          <Image
            src={product.images[1].src}
            alt=""
            aria-hidden
            fill
            sizes={sizes}
            className="scale-[1.06] object-cover opacity-0 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100"
          />
          <div className="absolute left-3 top-3 flex flex-col items-start gap-1">
            {product.badge && <span className="label bg-bone px-2 py-1 !text-[10px] text-ink">{product.badge}</span>}
            {soldOut && <span className="label bg-ink px-2 py-1 !text-[10px] text-bone">Sold out</span>}
            {low && <span className="label px-2 py-1 !text-[10px] text-ink/70">Low stock</span>}
          </div>
          {typeof index === "number" && <span className="label absolute bottom-3 left-3 text-ink/60">{String(index + 1).padStart(2, "0")}</span>}
        </div>
      </Link>

      <WishlistButton productId={product.id} name={product.name} className="absolute right-2 top-2 h-9 w-9 justify-center text-ink" />

      {!soldOut && (
        <button
          onClick={() => openQuickAdd(product.slug)}
          className={cn(
            "label absolute inset-x-3 bottom-3 hidden h-10 items-center justify-center bg-bone/95 text-ink backdrop-blur transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-ink hover:text-bone",
            "[@media(hover:hover)]:flex [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 focus-visible:flex focus-visible:translate-y-0 focus-visible:opacity-100",
          )}
          aria-label={`Quick add ${product.name}`}
        >
          Quick add +
        </button>
      )}
      </div>

      <div className="flex items-start justify-between gap-3 pt-3">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[13.5px] leading-snug lg:line-clamp-1">
            <Link href={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="label mt-1 text-ink/60">{product.color.name}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="text-[13.5px] tabular-nums">{formatPrice(product.price)}</span>
          {!soldOut && (
            <button onClick={() => openQuickAdd(product.slug)} className="label mt-1 text-ink/60 [@media(hover:hover)]:hidden" aria-label={`Quick add ${product.name}`}>
              + Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
