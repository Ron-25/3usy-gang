import { getBestSellers } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHead } from "./SectionHead";
import { Reveal } from "@/components/ui/Reveal";

export function BestSellers() {
  const items = getBestSellers(8);
  return (
    <section className="py-24 sm:py-32" aria-label="Best sellers">
      <SectionHead eyebrow="Best sellers — restocked weekly" title="Most wanted" link={{ href: "/shop?sort=best-selling", label: "Shop all" }} />
      <div className="px-gutter mt-14 grid grid-cols-2 gap-x-3 gap-y-12 lg:grid-cols-4">
        {items.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.07}>
            <ProductCard product={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
