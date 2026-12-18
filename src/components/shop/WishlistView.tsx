"use client";

import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/lib/hooks";
import { getProductById } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";

export function WishlistView() {
  const ids = useWishlist((s) => s.ids);
  const hydrated = useHydrated();
  const items = hydrated ? ids.map(getProductById).filter((p) => !!p) : [];
  if (hydrated && items.length === 0) {
    return (
      <div className="px-gutter flex min-h-[40vh] flex-col items-start gap-6 border-t border-ink/10 pb-28 pt-12">
        <p className="max-w-md text-[15px] text-ink/70">Nothing saved yet. Tap the heart on any product to keep it here.</p>
        <ButtonLink href="/shop">Browse the shop</ButtonLink>
      </div>
    );
  }
  return (
    <div className="px-gutter grid grid-cols-2 gap-x-3 gap-y-12 border-t border-ink/10 pb-28 pt-10 lg:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
