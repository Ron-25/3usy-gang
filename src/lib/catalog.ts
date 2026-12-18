import { products } from "@/data/products";
import { categories, collections, looks } from "@/data/content";
import type { CatalogFilters, CategorySlug, Product, Size } from "@/lib/types";

/**
 * Catalog repository. Every read in the UI goes through these functions,
 * so swapping the demo arrays for a DB / CMS / commerce API only means
 * re-implementing this file (make them async + "use cache" if needed).
 */

export const getAllProducts = () => products;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getCategories = () => categories;
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getCollections = () => collections;
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getLooks = () => looks;

export const getCollectionProducts = (slug: string) => products.filter((p) => p.collections.includes(slug));
export const getBestSellers = (limit = 8) => [...products].sort((a, b) => a.salesRank - b.salesRank).slice(0, limit);

export const totalStock = (p: Product) => Object.values(p.stock).reduce((a, b) => a + (b ?? 0), 0);
export const isSoldOut = (p: Product) => totalStock(p) === 0;
export const sizeInStock = (p: Product, s: Size) => (p.stock[s] ?? 0) > 0;
export const lowStock = (p: Product, s?: Size) => {
  const n = s ? (p.stock[s] ?? 0) : totalStock(p);
  return n > 0 && n <= (s ? 3 : 12);
};

export const getRelated = (p: Product, limit = 4) => {
  const scored = products
    .filter((x) => x.id !== p.id)
    .map((x) => ({
      x,
      score: (x.category === p.category ? 2 : 0) + x.collections.filter((c) => p.collections.includes(c)).length,
    }))
    .sort((a, b) => b.score - a.score || a.x.salesRank - b.x.salesRank);
  return scored.slice(0, limit).map((s) => s.x);
};

export const searchProducts = (q: string, list: Product[] = products) => {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return list;
  return list.filter((p) => {
    const hay = [p.name, p.category, p.color.name, p.description, ...p.collections].join(" ").toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
};

export const filterProducts = (f: CatalogFilters, list: Product[] = products) => {
  let out = f.q ? searchProducts(f.q, list) : [...list];
  if (f.collection) out = out.filter((p) => p.collections.includes(f.collection!));
  if (f.categories?.length) out = out.filter((p) => f.categories!.includes(p.category));
  if (f.colors?.length) out = out.filter((p) => f.colors!.includes(p.color.name));
  if (f.sizes?.length) out = out.filter((p) => f.sizes!.some((s) => sizeInStock(p, s)));
  if (f.minPrice != null) out = out.filter((p) => p.price >= f.minPrice!);
  if (f.maxPrice != null) out = out.filter((p) => p.price <= f.maxPrice!);
  if (f.inStockOnly) out = out.filter((p) => !isSoldOut(p));

  switch (f.sort) {
    case "newest":
      out.sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));
      break;
    case "price-asc":
      out.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      out.sort((a, b) => b.price - a.price);
      break;
    case "best-selling":
      out.sort((a, b) => a.salesRank - b.salesRank);
      break;
    default:
      break;
  }
  return out;
};

/** Facets derived from the catalog so filters always reflect real data. */
export const getFacets = (list: Product[] = products) => {
  const colors = new Map<string, string>();
  list.forEach((p) => colors.set(p.color.name, p.color.hex));
  const sizeOrder: Size[] = ["XS", "S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "36", "OS"];
  const sizes = sizeOrder.filter((s) => list.some((p) => p.sizes.includes(s)));
  const prices = list.map((p) => p.price);
  const cats = Array.from(new Set(list.map((p) => p.category))) as CategorySlug[];
  return {
    colors: Array.from(colors, ([name, hex]) => ({ name, hex })),
    sizes,
    categories: categories.filter((c) => cats.includes(c.slug)),
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
};
