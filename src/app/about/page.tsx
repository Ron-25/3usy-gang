import type { Metadata } from "next";
import Image from "next/image";
import { ImageReveal, LineReveal, Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Story", description: "From a parking garage to an international streetwear label." };

const chapters = [
  { year: "2024", title: "Level B3", text: "A screen-printing table in a rented parking space. The first 40 tees were printed at night and sold out of a car boot by the weekend." },
  { year: "2025", title: "The weight", text: "We moved to 480 GSM fleece and 300 GSM jersey because nothing else held the silhouette. Prices went up. So did the waiting list." },
  { year: "2026", title: "Built Different", text: "Drop 01 marks the first full collection: developed in-house, produced in a single run, shot without a single face." },
];

export default function AboutPage() {
  return (
    <>
      <header className="px-gutter pb-16 pt-[calc(var(--header-h)+72px)]">
        <p className="label text-ink/60">The story — Est. 2024</p>
        <h1 className="font-display mt-6 text-[clamp(45px,8.7vw,146px)]">
          <LineReveal lines={["Easy is", "a lie."]} immediate delay={0.2} />
        </h1>
        <Reveal delay={0.3} className="mt-10 grid gap-8 lg:grid-cols-12">
          <p className="text-[17px] leading-relaxed text-ink/75 lg:col-span-5 lg:col-start-8">
            The name reads easy. Making it never was. 3usy Gang is a streetwear label built from the underground up — heavier fabrics, longer cuts, no logos on the front and no faces in the campaigns. The clothes speak. We just make sure they say something.
          </p>
        </Reveal>
      </header>

      <ImageReveal className="relative mx-[var(--gutter)] aspect-[16/9] overflow-hidden bg-carbon">
        <Image src="/images/campaigns/hero-garage.webp" alt="Three faceless figures in an underground garage" fill sizes="100vw" className="object-cover" />
      </ImageReveal>

      <section className="px-gutter py-28" aria-label="Timeline">
        {chapters.map((c, i) => (
          <Reveal key={c.year} delay={i * 0.05} className="grid gap-6 border-t border-ink py-10 lg:grid-cols-12">
            <p className="font-display text-5xl lg:col-span-3">{c.year}</p>
            <h2 className="font-display text-3xl lg:col-span-3">{c.title}</h2>
            <p className="max-w-md text-[15px] leading-relaxed text-ink/70 lg:col-span-5 lg:col-start-8">{c.text}</p>
          </Reveal>
        ))}
      </section>

      <section className="px-gutter grid gap-3 pb-28 md:grid-cols-3" aria-label="Craft">
        {[
          { src: "/images/details/fleece.webp", t: "Fleece", d: "480 GSM brushed-back cotton, garment washed." },
          { src: "/images/products/washed-black-tee-2.webp", t: "Wash", d: "Acid and mineral washes done in small batches by hand." },
          { src: "/images/details/denim.webp", t: "Denim", d: "13.5 oz rigid cotton, washed down to smoke grey." },
        ].map((x, i) => (
          <Reveal key={x.t} delay={i * 0.08}>
            <div className="relative aspect-[4/5] overflow-hidden bg-carbon">
              <Image src={x.src} alt={`${x.t} detail`} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
            </div>
            <p className="font-display mt-4 text-2xl">{x.t}</p>
            <p className="mt-2 text-sm text-ink/65">{x.d}</p>
          </Reveal>
        ))}
      </section>

      <section className="px-gutter flex flex-col items-start gap-8 border-t border-ink/10 py-24 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-display max-w-3xl text-[clamp(30px,3.7vw,64px)]">The clothes carry the attitude.</p>
        <ButtonLink href="/collections/drop-01">Explore the drop</ButtonLink>
      </section>
    </>
  );
}
