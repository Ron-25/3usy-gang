"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import { Overlay } from "@/components/ui/Overlay";
import { useUI } from "@/store/ui";
import { searchProducts, getAllProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

const SUGGESTIONS = ["Hoodie", "Graphic tee", "Cargo", "Denim", "Washed", "Cap"];

export function SearchOverlay() {
  const { searchOpen, setSearch } = useUI();
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);
  const router = useRouter();
  const results = useMemo(() => (dq.trim() ? searchProducts(dq) : getAllProducts().slice(0, 4)), [dq]);
  const close = () => setSearch(false);

  return (
    <Overlay open={searchOpen} onClose={close} side="top" label="Search products" className="bg-bone text-ink">
      <div className="px-gutter pb-10 pt-6">
        <div className="flex items-center justify-between">
          <span className="label text-ink/60">Search</span>
          <button onClick={close} className="label link-u">Close</button>
        </div>
        <form
          className="mt-6 border-b border-ink"
          onSubmit={(e) => {
            e.preventDefault();
            close();
            router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
          }}
          role="search"
        >
          <label htmlFor="site-search" className="sr-only">Search products</label>
          <input
            id="site-search"
            data-autofocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="What are you looking for"
            autoComplete="off"
            className="font-display w-full bg-transparent pb-3 text-[8vw] placeholder:text-ink/20 focus:outline-none sm:text-3xl"
          />
        </form>
        <div className="mt-5 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => setQ(s)} className="label border border-ink/20 px-3 py-2 transition-colors hover:border-ink">
              {s}
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-baseline justify-between">
          <p className="label text-ink/60">{dq.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Trending now"}</p>
          {dq.trim() && results.length > 0 && (
            <Link href={`/shop?q=${encodeURIComponent(dq.trim())}`} onClick={close} className="label link-u">
              View all
            </Link>
          )}
        </div>
        {results.length === 0 ? (
          <p className="mt-6 max-w-md text-sm text-ink/70">Nothing matches “{dq}”. Try a category like hoodies, tees or cargo.</p>
        ) : (
          <ul className="no-scrollbar mt-4 grid grid-flow-col auto-cols-[42%] gap-3 overflow-x-auto sm:auto-cols-[22%] lg:auto-cols-[15%]">
            {results.slice(0, 8).map((p) => (
              <li key={p.id}>
                <Link href={`/product/${p.slug}`} onClick={close} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-ash">
                    <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="(min-width:1024px) 15vw, 42vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-2 text-[13px] leading-tight">{p.name}</p>
                  <p className="label mt-1 text-ink/60">{formatPrice(p.price)}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Overlay>
  );
}
