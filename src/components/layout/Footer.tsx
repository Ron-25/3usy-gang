import Link from "next/link";
import { site, categories } from "@/data/content";
import { WordmarkFill } from "./Wordmark";

const cols = [
  { title: "Shop", links: [{ label: "All products", href: "/shop" }, ...categories.map((c) => ({ label: c.name, href: `/shop/${c.slug}` }))] },
  { title: "Brand", links: [{ label: "Collections", href: "/collections" }, { label: "Lookbook", href: "/lookbook" }, { label: "Story", href: "/about" }, { label: "Saved items", href: "/wishlist" }] },
  { title: "Help", links: [{ label: "Contact", href: "/contact" }, { label: "Shipping", href: "/contact#faq" }, { label: "Returns", href: "/contact#faq" }, { label: "Size guide", href: "/contact#faq" }] },
];

export function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="px-gutter grid gap-14 pb-12 pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label text-bone/60">3usy Gang Studio</p>
          <p className="font-display mt-4 text-3xl sm:text-4xl">From the underground,
            <br />for the world.</p>
          <div className="mt-8 grid max-w-md grid-cols-2 gap-6 text-sm text-bone/60">
            <p>Studio & showroom
              <br />By appointment only</p>
            <p>
              <a href="mailto:studio@3usygang.com" className="link-u text-bone/85">studio@3usygang.com</a>
              <br />Mon–Fri, 10:00–18:00
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-6 lg:col-start-7">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="label text-bone/60">{c.title}</p>
              <ul className="mt-5 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="link-u text-[14px] text-bone/85 hover:text-bone">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="label text-bone/60">Follow</p>
            <ul className="mt-5 space-y-2.5">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-u text-[14px] text-bone/85">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="px-gutter text-bone">
        <WordmarkFill />
      </div>
      <div className="px-gutter flex flex-col gap-3 border-t border-bone/10 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="label text-bone/60">© 2026 3usy Gang. Built different.</p>
        <p className="label text-bone/60">Demo storefront — no real payments are processed</p>
      </div>
    </footer>
  );
}
