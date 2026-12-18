import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ShopView } from "@/components/shop/ShopView";
import { ShopSkeleton } from "@/components/shop/ShopSkeleton";
import { PageTitle } from "@/components/shop/PageTitle";
import { getCategories, getCategory, getAllProducts } from "@/lib/catalog";

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  return { title: c?.name ?? "Shop", description: c?.blurb };
}

export default async function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  const count = getAllProducts().filter((p) => p.category === c.slug).length;
  return (
    <>
      <PageTitle eyebrow={`Category ${c.index}`} title={c.name} count={count} description={c.blurb} />
      <Suspense fallback={<ShopSkeleton />}>
        <ShopView lockedCategory={c.slug} />
      </Suspense>
    </>
  );
}
