import Image from "next/image";
import { NewsletterForm } from "./NewsletterForm";
import { Reveal } from "@/components/ui/Reveal";

export function NewsletterSection() {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink text-bone" aria-labelledby="nl-title">
      <Image src="/images/campaigns/empty-level.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-45" />
      <div className="px-gutter grid min-h-[78svh] content-center gap-10 py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="label text-bone/60">Members only — The List</p>
          <h2 id="nl-title" className="font-display mt-6 text-[clamp(35px,5.6vw,93px)]">
            Get the drop
            <br />
            before the drop.
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="self-end lg:col-span-4 lg:col-start-9">
          <p className="max-w-sm text-[15px] text-bone/70">
            Every piece is made in a single run. Members get the date, the time and a private link 24 hours before release.
          </p>
          <div className="mt-8">
            <NewsletterForm source="home" />
          </div>
          <p className="label mt-4 text-bone/60">No spam. Unsubscribe anytime.</p>
        </Reveal>
      </div>
    </section>
  );
}
