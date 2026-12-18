import { NextResponse, type NextRequest } from "next/server";
import { products } from "@/data/products";
import { categories, collections } from "@/data/content";

/**
 * Unknown catalog slugs get a real 404 status (partially prerendered dynamic
 * routes would otherwise stream the not-found UI with a 200).
 * When the catalog moves to a database, replace these sets with a lookup.
 */
const known: Record<string, Set<string>> = {
  product: new Set(products.map((p) => p.slug)),
  shop: new Set(categories.map((c) => c.slug)),
  collections: new Set(collections.map((c) => c.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (slug && known[section] && !known[section].has(slug)) {
    return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/product/:slug", "/shop/:slug", "/collections/:slug"],
};
