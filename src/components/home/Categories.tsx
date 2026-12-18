import Image from "next/image";
import Link from "next/link";
import { getCategories, getAllProducts } from "@/lib/catalog";
import { SectionHead } from "./SectionHead";
import { Reveal } from "@/components/ui/Reveal";

export function Categories() {
  const cats = getCategories();
  const all = getAllProducts();
  return (
    <section className="border-t border-ink/10 py-24 sm:py-32" aria-label="Shop by category">
      <SectionHead eyebrow="Shop by category" title="The uniform" link={{ href: "/shop", label: "All products" }} />
      <div className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto px-[var(--gutter)] lg:grid lg:grid-cols-5 lg:overflow-visible">
        {cats.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.06} className="w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-auto">
            <Link href={`/shop/${c.slug}`} className="group relative block aspect-[3/4.4] overflow-hidden bg-carbon text-paper">
              <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width:1024px) 20vw, 72vw" className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,11,11,0.6),transparent_45%)]" />
              <div className="absolute inset-x-0 top-0 flex justify-between p-4">
                <span className="label text-paper/80">{c.index}</span>
                <span className="label text-paper/75">{(() => { const n = all.filter((p) => p.category === c.slug).length; return `${n} ${n === 1 ? "item" : "items"}`; })()}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-[clamp(30px,2.7vw,45px)]">{c.name}</p>
                <p className="label mt-2 max-h-0 overflow-hidden text-paper/75 opacity-0 transition-all duration-500 group-hover:max-h-8 group-hover:opacity-100">{c.blurb} →</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
