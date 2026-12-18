/**
 * Domain types. These mirror the shape a CMS / commerce backend
 * (Shopify, Medusa, Sanity, a custom DB…) would return, so the demo
 * data in /src/data can be swapped for a real source without touching UI.
 */

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL" | "28" | "30" | "32" | "34" | "36" | "OS";

export type CategorySlug = "tees" | "hoodies" | "pants" | "denim" | "headwear";

export interface Colorway {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  /** Intrinsic size, needed only where the image is art-directed. */
  width?: number;
  height?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number; // USD, whole units
  compareAtPrice?: number;
  category: CategorySlug;
  collections: string[]; // collection slugs
  color: Colorway;
  sizes: Size[];
  /** Units available per size. 0 = sold out for that size. */
  stock: Partial<Record<Size, number>>;
  images: [ProductImage, ProductImage, ...ProductImage[]];
  description: string;
  details: string[];
  composition: string;
  fit: string;
  gsm?: number;
  badge?: "New" | "Drop 01" | "Limited";
  /** Lower = sells more. Used for "Best sellers" sorting. */
  salesRank: number;
  releasedAt: string; // ISO date
  sizeChart: "tops" | "bottoms" | "headwear";
}

export interface Category {
  slug: CategorySlug;
  name: string;
  index: string;
  image: ProductImage;
  blurb: string;
}

export interface Collection {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  image: ProductImage;
  imagePortrait?: ProductImage;
}

export interface Look {
  id: string;
  index: string;
  title: string;
  image: ProductImage;
  productSlugs: string[];
  location: string;
}

export interface CartLine {
  productId: string;
  slug: string;
  size: Size;
  quantity: number;
}

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "best-selling";

export interface CatalogFilters {
  q?: string;
  categories?: CategorySlug[];
  sizes?: Size[];
  colors?: string[];
  collection?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sort?: SortKey;
}
