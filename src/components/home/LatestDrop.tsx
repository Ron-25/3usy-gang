import Image from "next/image";
import Link from "next/link";
import { getCollectionProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

export function LatestDrop() {
  const items = getCollectionProducts("drop-01");
  return (
    <section className="pb-28 pt-24 sm:pt-32" aria-labelledby="drop-title">
      <div className="px-gutter grid gap-x-10 gap-y-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="label text-ink/60">Latest release — 12.12.26</p>
          <h2 id="drop-title" className="font-display mt-4 text-[clamp(40px,6.8vw,112px)]">
            Drop 01
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="self-end lg:col-span-4 lg:col-start-9">
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/70">
            Five pieces shot after midnight on level B3. 480 GSM fleece, cotton ripstop and a hand-screened fractured-concrete print. Released once.
          </p>
          <Link href="/collections/drop-01" className="label link-u mt-6 inline-block">
            Shop the drop ({items.length}) →
          </Link>
        </Reveal>
      </div>

      <div className="px-gutter mt-14 grid gap-x-3 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href="/lookbook" className="group relative block">
            <ImageReveal className="relative aspect-[3/4] overflow-hidden bg-carbon lg:sticky lg:top-28">
              <Image src="/images/lookbook/look-01.webp" alt="Charcoal hoodie, cargo pants and cap on a faceless figure in a dark garage" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-[1.03]" />
              <span className="label absolute bottom-4 left-4 text-paper/80">Look 01 — Level B3</span>
            </ImageReveal>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:col-span-7">
          {items.slice(0, 4).map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.08}>
              <ProductCard product={p} sizes="(min-width:1024px) 28vw, 50vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
