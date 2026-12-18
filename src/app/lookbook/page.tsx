import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLooks, getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { ImageReveal, LineReveal, Reveal } from "@/components/ui/Reveal";
import { QuickAddTrigger } from "@/components/shop/LookShopButton";

export const metadata: Metadata = { title: "Lookbook FW26", description: "“Anonymous” — the FW26 lookbook. Six looks shot in garages, tunnels and studios." };

export default function LookbookPage() {
  const looks = getLooks();
  return (
    <>
      <section className="grain relative flex h-[calc(100svh-32px)] min-h-[600px] items-end overflow-hidden bg-ink text-paper">
        <Image src="/images/campaigns/spiral-ramp.webp" alt="A lone figure on a spiral concrete parking ramp" fill preload sizes="100vw" quality={85} className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,11,11,0.75),rgba(11,11,11,0)_55%)]" />
        <div className="px-gutter relative w-full pb-12">
          <p className="label text-paper/70">Lookbook — FW26 — 06 looks</p>
          <h1 className="font-display mt-5 text-[clamp(50px,9.9vw,174px)]">
            <LineReveal lines={["Anonymous"]} immediate delay={0.3} />
          </h1>
          <p className="mt-4 max-w-md text-[15px] text-paper/75">No faces. Only form. Shot across three nights between level B3, a service tunnel and Studio 4.</p>
        </div>
      </section>

      <div className="px-gutter space-y-28 py-28 sm:space-y-40">
        {looks.map((look, i) => {
          const items = look.productSlugs.map((s) => getProduct(s)!).filter(Boolean);
          const total = items.reduce((a, p) => a + p.price, 0);
          const flip = i % 2 === 1;
          return (
            <article key={look.id} id={`look-${look.index}`} className="grid scroll-mt-32 items-end gap-8 lg:grid-cols-12">
              <ImageReveal className={`relative aspect-[3/4] overflow-hidden bg-carbon lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                <Image src={look.image.src} alt={look.image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </ImageReveal>
              <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                <Reveal>
                  <p className="label text-ink/60">Look {look.index} — {look.location}</p>
                  <h2 className="font-display mt-4 text-[clamp(35px,4.3vw,74px)]">{look.title}</h2>
                </Reveal>
                <ul className="mt-8 border-t border-ink/15">
                  {items.map((p) => (
                    <li key={p.id} className="flex items-center border-b border-ink/15">
                      <Link href={`/product/${p.slug}`} className="group flex flex-1 items-center gap-4 py-3">
                        <span className="relative h-16 w-12 shrink-0 overflow-hidden bg-ash">
                          <Image src={p.images[0].src} alt="" fill sizes="48px" className="object-cover" />
                        </span>
                        <span className="flex-1 text-[14px] group-hover:underline">{p.name}</span>
                        <span className="text-[14px] tabular-nums">{formatPrice(p.price)}</span>
                      </Link>
                      <QuickAddTrigger slug={p.slug} name={p.name} />
                    </li>
                  ))}
                </ul>
                <p className="label mt-6 text-ink/60">Full look — {formatPrice(total)}</p>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
