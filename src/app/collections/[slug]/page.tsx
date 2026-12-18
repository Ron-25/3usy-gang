import type { Metadata } from "next";
import { ArtDirectedImage } from "@/components/ui/ArtDirectedImage";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ShopView } from "@/components/shop/ShopView";
import { ShopSkeleton } from "@/components/shop/ShopSkeleton";
import { getCollections, getCollection, getCollectionProducts } from "@/lib/catalog";
import { LineReveal, Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  return { title: c?.name, description: c?.description, openGraph: c ? { images: [c.image.src] } : undefined };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();
  const count = getCollectionProducts(c.slug).length;
  return (
    <>
      <section className="grain relative flex h-[calc(88svh-32px)] min-h-[560px] items-end overflow-hidden bg-ink text-paper">
        <ArtDirectedImage
          priority
          desktop={{ src: c.image.src, width: 1536, height: 864 }}
          mobile={c.imagePortrait ? { src: c.imagePortrait.src, width: c.imagePortrait.width ?? 960, height: c.imagePortrait.height ?? 1280 } : { src: c.image.src, width: 1536, height: 864 }}
          alt={c.image.alt}
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,11,11,0.7),rgba(11,11,11,0)_55%)]" />
        <div className="px-gutter relative grid w-full gap-6 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="label text-paper/70">{c.eyebrow} <span className="ml-3">[{count}]</span></p>
            </Reveal>
            <h1 className="font-display mt-5 text-[clamp(45px,8.1vw,136px)]">
              <LineReveal lines={[c.name]} immediate delay={0.3} />
            </h1>
          </div>
          <Reveal delay={0.4} className="self-end lg:col-span-4">
            <p className="max-w-sm text-[15px] leading-relaxed text-paper/80 lg:ml-auto">{c.description}</p>
          </Reveal>
        </div>
      </section>
      <div className="h-10" />
      <Suspense fallback={<ShopSkeleton />}>
        <ShopView lockedCollection={c.slug} />
      </Suspense>
    </>
  );
}
