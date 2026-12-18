import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/shop/ShopView";
import { ShopSkeleton } from "@/components/shop/ShopSkeleton";
import { PageTitle } from "@/components/shop/PageTitle";
import { getAllProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Shop all", description: "Heavyweight tees, hoodies, cargo, denim and headwear." };

export default function ShopPage() {
  return (
    <>
      <PageTitle eyebrow="Shop — FW26" title="All products" count={getAllProducts().length} description="Every piece in the current run. Heavyweight fabrics, oversized cuts, limited quantities." />
      <Suspense fallback={<ShopSkeleton />}>
        <ShopView />
      </Suspense>
    </>
  );
}
