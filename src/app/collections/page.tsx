import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCollections, getCollectionProducts } from "@/lib/catalog";
import { PageTitle } from "@/components/shop/PageTitle";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Collections" };

export default function CollectionsPage() {
  const cols = getCollections();
  return (
    <>
      <PageTitle eyebrow="Collections" title="Series" description="Drops, series and the permanent uniform. Each collection is released once and documented in full." />
      <div className="px-gutter grid gap-x-3 gap-y-20 pb-32 pt-6 md:grid-cols-2">
        {cols.map((c, i) => (
          <Link key={c.slug} href={`/collections/${c.slug}`} className={`group block ${i % 2 === 1 ? "md:mt-40" : ""}`}>
            <ImageReveal className="relative aspect-[4/5] overflow-hidden bg-carbon">
              <Image src={(c.imagePortrait ?? c.image).src} alt={(c.imagePortrait ?? c.image).alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
            </ImageReveal>
            <Reveal className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <p className="label text-ink/60">{c.eyebrow} · {getCollectionProducts(c.slug).length} pieces</p>
                <h2 className="font-display mt-3 text-[clamp(30px,3.7vw,64px)] break-words">{c.name}</h2>
                <p className="mt-3 max-w-sm text-sm text-ink/65">{c.description}</p>
              </div>
              <span className="label link-u shrink-0 pb-2">Explore →</span>
            </Reveal>
          </Link>
        ))}
      </div>
    </>
  );
}
