"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { CatalogFilters, CategorySlug, Size, SortKey } from "@/lib/types";
import { filterProducts, getAllProducts, getFacets, getCollectionProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { Overlay } from "@/components/ui/Overlay";
import { Button } from "@/components/ui/Button";
import { cn, formatPrice } from "@/lib/format";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "best-selling", label: "Best selling" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

const PRICE_BANDS = [
  { label: "Under $100", min: 0, max: 99 },
  { label: "$100 – $200", min: 100, max: 200 },
  { label: "Over $200", min: 201, max: 10000 },
];

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

export function ShopView({ lockedCategory, lockedCollection }: { lockedCategory?: CategorySlug; lockedCollection?: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const [drawer, setDrawer] = useState(false);
  const [dense, setDense] = useState(false);

  const base = useMemo(() => (lockedCollection ? getCollectionProducts(lockedCollection) : getAllProducts()), [lockedCollection]);
  const facets = useMemo(() => getFacets(base), [base]);

  const filters: CatalogFilters = {
    q: params.get("q") ?? undefined,
    categories: lockedCategory ? [lockedCategory] : (list(params.get("cat")) as CategorySlug[]),
    sizes: list(params.get("size")) as Size[],
    colors: list(params.get("color")),
    minPrice: params.get("min") ? Number(params.get("min")) : undefined,
    maxPrice: params.get("max") ? Number(params.get("max")) : undefined,
    inStockOnly: params.get("stock") === "1",
    sort: (params.get("sort") as SortKey) ?? "featured",
  };
  const results = filterProducts(filters, base);

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    const qs = next.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };
  const toggleIn = (key: string, value: string) => {
    const cur = list(params.get(key));
    const next = cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value];
    update({ [key]: next.length ? next.join(",") : null });
  };

  const active: { key: string; label: string; clear: () => void }[] = [
    ...(filters.q ? [{ key: "q", label: `“${filters.q}”`, clear: () => update({ q: null }) }] : []),
    ...(!lockedCategory ? (filters.categories ?? []).map((c) => ({ key: `cat-${c}`, label: facets.categories.find((x) => x.slug === c)?.name ?? c, clear: () => toggleIn("cat", c) })) : []),
    ...(filters.sizes ?? []).map((s) => ({ key: `size-${s}`, label: `Size ${s}`, clear: () => toggleIn("size", s) })),
    ...(filters.colors ?? []).map((c) => ({ key: `color-${c}`, label: c, clear: () => toggleIn("color", c) })),
    ...(filters.minPrice != null || filters.maxPrice != null
      ? [{ key: "price", label: `${formatPrice(filters.minPrice ?? 0)} – ${filters.maxPrice && filters.maxPrice < 10000 ? formatPrice(filters.maxPrice) : "+"}`, clear: () => update({ min: null, max: null }) }]
      : []),
    ...(filters.inStockOnly ? [{ key: "stock", label: "In stock", clear: () => update({ stock: null }) }] : []),
  ];
  const clearAll = () => startTransition(() => router.replace(pathname, { scroll: false }));

  return (
    <div>
      {/* Toolbar */}
      <div className="sticky top-[var(--header-h)] z-20 border-y border-ink/10 bg-bone/92 backdrop-blur-md">
        <div className="px-gutter flex h-14 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-5">
            <button onClick={() => setDrawer(true)} className="label link-u shrink-0" aria-haspopup="dialog">
              Filter{active.length ? ` (${active.length})` : ""}
            </button>
            {!lockedCategory && (
              <div className="no-scrollbar hidden min-w-0 items-center gap-1 overflow-x-auto md:flex">
                {facets.categories.map((c) => {
                  const on = filters.categories?.includes(c.slug);
                  return (
                    <button
                      key={c.slug}
                      onClick={() => toggleIn("cat", c.slug)}
                      aria-pressed={on}
                      className={cn("label shrink-0 px-3 py-1.5 transition-colors", on ? "bg-ink text-bone" : "text-ink/60 hover:text-ink")}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <span className="label hidden tabular-nums text-ink/60 sm:inline" aria-live="polite">
              {results.length} {results.length === 1 ? "product" : "products"}
            </span>
            <label className="label flex items-center gap-2">
              <span className="hidden text-ink/60 sm:inline">Sort</span>
              <select
                value={filters.sort}
                onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}
                className="label cursor-pointer appearance-none bg-transparent pr-1 focus:outline-none"
                aria-label="Sort products"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <span aria-hidden>↓</span>
            </label>
            <button onClick={() => setDense((d) => !d)} className="label hidden text-ink/60 hover:text-ink lg:block" aria-label={dense ? "Show larger products" : "Show more products per row"}>
              {dense ? "▢ 3" : "▦ 4"}
            </button>
          </div>
        </div>
        {active.length > 0 && (
          <div className="px-gutter flex flex-wrap items-center gap-2 pb-3">
            {active.map((a) => (
              <button key={a.key} onClick={a.clear} className="label flex items-center gap-2 border border-ink/20 px-2.5 py-1 hover:border-ink">
                {a.label} <span aria-hidden>×</span>
                <span className="sr-only">Remove filter</span>
              </button>
            ))}
            <button onClick={clearAll} className="label link-u ml-2 text-ink/60">Clear all</button>
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="px-gutter pb-28 pt-10">
        {results.length === 0 ? (
          <div className="flex min-h-[40vh] flex-col items-start justify-center gap-6">
            <p className="font-display text-4xl">No matches.</p>
            <p className="max-w-sm text-sm text-ink/65">Nothing fits that combination right now. Loosen a filter or browse the full catalog.</p>
            <Button variant="outline" onClick={clearAll}>Clear filters</Button>
          </div>
        ) : (
          <motion.ul layout className={cn("grid grid-cols-2 gap-x-3 gap-y-12", dense ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            <AnimatePresence mode="popLayout">
              {results.map((p, i) => (
                <motion.li
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 8) * 0.03 }}
                >
                  <ProductCard product={p} priority={i < 4} sizes={dense ? "(min-width:1024px) 25vw, 50vw" : "(min-width:1024px) 33vw, 50vw"} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>

      {/* Filter drawer */}
      <Overlay open={drawer} onClose={() => setDrawer(false)} side="left" label="Filters" className="bg-bone text-ink">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 className="font-display text-xl">Filter</h2>
          <button onClick={() => setDrawer(false)} className="label link-u" data-autofocus>Close</button>
        </div>
        <div className="flex-1 space-y-10 overflow-y-auto px-6 py-8">
          {!lockedCategory && (
            <FilterGroup title="Category">
              <div className="flex flex-wrap gap-2">
                {facets.categories.map((c) => (
                  <Chip key={c.slug} on={!!filters.categories?.includes(c.slug)} onClick={() => toggleIn("cat", c.slug)}>{c.name}</Chip>
                ))}
              </div>
            </FilterGroup>
          )}
          <FilterGroup title="Size">
            <div className="grid grid-cols-6 gap-1.5">
              {facets.sizes.map((s) => (
                <Chip key={s} on={!!filters.sizes?.includes(s)} onClick={() => toggleIn("size", s)} square>{s}</Chip>
              ))}
            </div>
          </FilterGroup>
          <FilterGroup title="Colour">
            <div className="grid grid-cols-2 gap-2">
              {facets.colors.map((c) => {
                const on = !!filters.colors?.includes(c.name);
                return (
                  <button key={c.name} onClick={() => toggleIn("color", c.name)} aria-pressed={on} className={cn("flex items-center gap-3 border px-3 py-2.5 text-left text-[13px] transition-colors", on ? "border-ink" : "border-ink/15 hover:border-ink/50")}>
                    <span className="h-4 w-4 shrink-0 border border-ink/15" style={{ background: c.hex }} />
                    {c.name}
                  </button>
                );
              })}
            </div>
          </FilterGroup>
          <FilterGroup title="Price">
            <div className="flex flex-wrap gap-2">
              {PRICE_BANDS.map((b) => {
                const on = filters.minPrice === b.min && filters.maxPrice === b.max;
                return (
                  <Chip key={b.label} on={on} onClick={() => update(on ? { min: null, max: null } : { min: String(b.min), max: String(b.max) })}>{b.label}</Chip>
                );
              })}
            </div>
            <PriceRange key={`${filters.minPrice}-${filters.maxPrice}`} min={facets.minPrice} max={facets.maxPrice} valueMin={filters.minPrice} valueMax={filters.maxPrice} onCommit={(a, b) => update({ min: String(a), max: String(b) })} />
          </FilterGroup>
          <FilterGroup title="Availability">
            <label className="flex cursor-pointer items-center justify-between text-[14px]">
              Hide sold out sizes & products
              <input type="checkbox" checked={!!filters.inStockOnly} onChange={(e) => update({ stock: e.target.checked ? "1" : null })} className="h-4 w-4 accent-[#0b0b0b]" />
            </label>
          </FilterGroup>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-ink/10 p-6">
          <Button variant="outline" onClick={clearAll}>Clear</Button>
          <Button onClick={() => setDrawer(false)}>Show {results.length}</Button>
        </div>
      </Overlay>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="label mb-4 text-ink/60">{title}</legend>
      {children}
    </fieldset>
  );
}

function Chip({ on, onClick, children, square }: { on: boolean; onClick: () => void; children: React.ReactNode; square?: boolean }) {
  return (
    <button onClick={onClick} aria-pressed={on} className={cn("border text-[13px] transition-colors", square ? "h-11" : "px-3.5 py-2", on ? "border-ink bg-ink text-bone" : "border-ink/15 hover:border-ink/50")}>
      {children}
    </button>
  );
}

function PriceRange({ min, max, valueMin, valueMax, onCommit }: { min: number; max: number; valueMin?: number; valueMax?: number; onCommit: (a: number, b: number) => void }) {
  const [a, setA] = useState(valueMin ?? min);
  const [b, setB] = useState(Math.min(valueMax ?? max, max));
  return (
    <div className="mt-6">
      <div className="flex justify-between text-[13px] tabular-nums">
        <span>{formatPrice(a)}</span>
        <span>{formatPrice(b)}</span>
      </div>
      <div className="relative mt-3 h-6">
        <div className="absolute top-1/2 h-px w-full bg-ink/20" />
        <div className="absolute top-1/2 h-px bg-ink" style={{ left: `${((a - min) / (max - min)) * 100}%`, right: `${100 - ((b - min) / (max - min)) * 100}%` }} />
        <input aria-label="Minimum price" type="range" min={min} max={max} step={5} value={a} onChange={(e) => setA(Math.min(Number(e.target.value), b - 5))} onPointerUp={() => onCommit(a, b)} onKeyUp={() => onCommit(a, b)} className="range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent" />
        <input aria-label="Maximum price" type="range" min={min} max={max} step={5} value={b} onChange={(e) => setB(Math.max(Number(e.target.value), a + 5))} onPointerUp={() => onCommit(a, b)} onKeyUp={() => onCommit(a, b)} className="range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent" />
      </div>
    </div>
  );
}
