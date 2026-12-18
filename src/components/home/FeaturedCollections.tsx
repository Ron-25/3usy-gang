import Image from "next/image";
import Link from "next/link";
import { getCollection, getCollectionProducts } from "@/lib/catalog";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

export function FeaturedCollections() {
  const underground = getCollection("underground")!;
  const afterHours = getCollection("after-hours")!;
  const essentials = getCollection("essentials")!;
  return (
    <section className="border-t border-ink/10 py-24 sm:py-32" aria-label="Featured collections">
      <div className="px-gutter grid gap-x-3 gap-y-16 lg:grid-cols-12">
        <Link href={`/collections/${underground.slug}`} className="group block lg:col-span-8">
          <ImageReveal className="relative aspect-[16/10] overflow-hidden bg-carbon">
            <Image src={underground.image.src} alt={underground.image.alt} fill sizes="(min-width:1024px) 66vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
          </ImageReveal>
          <Reveal className="mt-5 flex items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="label text-ink/60">{underground.eyebrow} · {getCollectionProducts(underground.slug).length} pieces</p>
              <h3 className="font-display mt-3 text-[clamp(30px,3.7vw,60px)]">{underground.name}</h3>
            </div>
            <p className="hidden max-w-xs pb-2 text-sm text-ink/65 md:block">{underground.description}</p>
          </Reveal>
        </Link>

        <Link href={`/collections/${afterHours.slug}`} className="group block lg:col-span-4 lg:mt-[14vw]">
          <ImageReveal className="relative aspect-[3/4] overflow-hidden bg-carbon">
            <Image src={afterHours.imagePortrait!.src} alt={afterHours.imagePortrait!.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
          </ImageReveal>
          <Reveal className="mt-5">
            <p className="label text-ink/60">{afterHours.eyebrow} · {getCollectionProducts(afterHours.slug).length} pieces</p>
            <h3 className="font-display mt-3 text-[clamp(30px,3.7vw,60px)]">{afterHours.name}</h3>
            <p className="mt-3 max-w-xs text-sm text-ink/65">{afterHours.description}</p>
          </Reveal>
        </Link>
      </div>

      <Reveal className="px-gutter mt-20">
        <Link href={`/collections/${essentials.slug}`} className="group flex items-center justify-between gap-6 border-y border-ink py-6">
          <span className="label text-ink/60">{essentials.eyebrow}</span>
          <span className="font-display text-[clamp(30px,3.7vw,60px)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
            {essentials.name}
          </span>
          <span className="label">Shop →</span>
        </Link>
      </Reveal>
    </section>
  );
}
