import type { Metadata } from "next";
import { ContactForm } from "@/components/checkout/ContactForm";
import { AccordionItem } from "@/components/ui/Accordion";
import { LineReveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Contact", description: "Orders, wholesale, press and everything else." };

const faq = [
  { q: "When will my order ship?", a: "Orders leave our studio within 24 hours, Monday to Friday. You'll get tracking by email as soon as it's on its way." },
  { q: "Do you ship worldwide?", a: "Yes. Shipping is free on orders over $250. Duties are calculated at checkout so there are no surprises on delivery." },
  { q: "What is your returns policy?", a: "Returns are accepted within 30 days of delivery, unworn and with tags attached. Exchanges for a different size are free." },
  { q: "How do your pieces fit?", a: "Everything is cut oversized. Take your usual size for the intended fit or size down for a cleaner line. Each product page has a full size guide." },
  { q: "Will sold-out items restock?", a: "Drops are made in a single run and do not restock. Essentials are restocked regularly — join the list to be notified." },
];

export default function ContactPage() {
  return (
    <div className="px-gutter pb-28 pt-[calc(var(--header-h)+72px)]">
      <p className="label text-ink/60">Contact — Customer care</p>
      <h1 className="font-display mt-6 text-[clamp(45px,8.1vw,136px)]">
        <LineReveal lines={["Talk to us."]} immediate delay={0.2} />
      </h1>
      <div className="mt-16 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ContactForm />
        </div>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          {[
            ["Customer care", "care@3usygang.com", "Replies within 24h, Mon–Fri"],
            ["Wholesale", "wholesale@3usygang.com", "Stockist enquiries"],
            ["Press", "press@3usygang.com", "Samples & features"],
          ].map(([t, e, d]) => (
            <div key={t} className="border-t border-ink pt-4">
              <p className="label text-ink/60">{t}</p>
              <a href={`mailto:${e}`} className="link-u mt-2 inline-block text-lg">{e}</a>
              <p className="mt-1 text-sm text-ink/60">{d}</p>
            </div>
          ))}
        </aside>
      </div>
      <section id="faq" className="mt-28 grid scroll-mt-32 gap-10 lg:grid-cols-12" aria-labelledby="faq-title">
        <h2 id="faq-title" className="font-display text-[clamp(30px,3.7vw,60px)] lg:col-span-4">FAQ</h2>
        <div className="border-t border-ink/15 lg:col-span-7 lg:col-start-6">
          {faq.map((f) => (
            <AccordionItem key={f.q} title={f.q}>{f.a}</AccordionItem>
          ))}
        </div>
      </section>
    </div>
  );
}
