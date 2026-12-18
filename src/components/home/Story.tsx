import Image from "next/image";
import Link from "next/link";
import { ImageReveal, Reveal } from "@/components/ui/Reveal";

const facts = [
  { k: "480", u: "GSM", d: "Heaviest fleece in the line" },
  { k: "01", u: "Run", d: "Every drop, made once" },
  { k: "00", u: "Logos", d: "On the front. Ever." },
  { k: "30", u: "Days", d: "Free returns, worldwide" },
];

export function Story() {
  return (
    <section className="border-t border-ink/10 py-24 sm:py-32" aria-labelledby="story-title">
      <div className="px-gutter grid gap-x-10 gap-y-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="label text-ink/60">The story — Est. 2024</p>
            <h2 id="story-title" className="font-display mt-6 text-[clamp(32px,4.6vw,77px)]">
              Made for the ones who never asked for permission.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:max-w-2xl">
            <Reveal delay={0.05}>
              <p className="text-[15px] leading-relaxed text-ink/75">
                3usy Gang started in a parking garage with a screen-printing table and no plan B. The name is a joke on how easy it looked from the outside — nothing about it was.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-[15px] leading-relaxed text-ink/75">
                Today every piece is still developed in small runs: heavier fabrics, longer cuts, washes done by hand. Underground in spirit, obsessive in the details.
              </p>
              <Link href="/about" className="label link-u mt-6 inline-block">Our story →</Link>
            </Reveal>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-3 self-start lg:col-span-5">
          <ImageReveal className="relative col-span-3 aspect-[3/4] overflow-hidden bg-carbon">
            <Image src="/images/products/midnight-oversized-hoodie-2.webp" alt="Washed hoodie draped over a steel chair under a spotlight" fill sizes="(min-width:1024px) 25vw, 60vw" className="object-cover" />
          </ImageReveal>
          <div className="col-span-2 flex flex-col gap-3 pt-16">
            <ImageReveal className="relative aspect-square overflow-hidden bg-carbon" delay={0.1}>
              <Image src="/images/details/fleece.webp" alt="Macro detail of heavyweight fleece and ribbed cuff" fill sizes="20vw" className="object-cover" />
            </ImageReveal>
            <ImageReveal className="relative aspect-square overflow-hidden bg-carbon" delay={0.2}>
              <Image src="/images/details/denim.webp" alt="Macro detail of washed denim twill and seam" fill sizes="20vw" className="object-cover" />
            </ImageReveal>
          </div>
        </div>
      </div>
      <div className="px-gutter mt-24 grid grid-cols-2 border-t border-ink lg:grid-cols-4">
        {facts.map((f, i) => (
          <Reveal key={f.u} delay={i * 0.06} className="border-b border-ink/15 py-8 pr-4 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
            <p className="font-display text-[clamp(40px,4.3vw,69px)]">
              {f.k}
              <span className="label ml-2 align-top text-ink/60">{f.u}</span>
            </p>
            <p className="label mt-3 text-ink/60">{f.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
