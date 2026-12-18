import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProducts, getProduct, getRelated, getLooks, getCategory, isSoldOut } from "@/lib/catalog";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: p.description, openGraph: { images: [p.images[0].src] } };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = getRelated(product, 4);
  const looks = getLooks().filter((l) => l.productSlugs.includes(product.slug)).slice(0, 2);
  const category = getCategory(product.category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((i) => i.src),
    description: product.description,
    brand: { "@type": "Brand", name: "3usy Gang" },
    sku: product.id,
    color: product.color.name,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: isSoldOut(product) ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="px-gutter label pb-4 pt-[calc(var(--header-h)+20px)] text-ink/60">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/shop" className="link-u">Shop</Link> /</li>
          {category && <li><Link href={`/shop/${category.slug}`} className="link-u">{category.name}</Link> /</li>}
          <li aria-current="page" className="text-ink">{product.name}</li>
        </ol>
      </nav>

      <div className="lg:px-gutter grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} name={product.name} />
        </div>
        <div className="px-gutter lg:col-span-5 lg:px-0">
          <ProductInfo product={product} />
        </div>
      </div>

      {looks.length > 0 && (
        <section className="mt-28 border-t border-ink/10 pt-20" aria-labelledby="worn-title">
          <div className="px-gutter grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="label text-ink/60">Worn in the campaign</p>
              <h2 id="worn-title" className="font-display mt-4 text-[clamp(30px,3.7vw,60px)]">The look</h2>
              <p className="mt-4 max-w-xs text-sm text-ink/65">Styled for FW26 “Anonymous”. Tap a look to shop every piece.</p>
            </Reveal>
            <div className="grid grid-cols-2 gap-3 lg:col-span-7 lg:col-start-6">
              {looks.map((l) => (
                <Link key={l.id} href={`/lookbook#look-${l.index}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-carbon">
                    <Image src={l.image.src} alt={l.image.alt} fill sizes="(min-width:1024px) 28vw, 50vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]" />
                  </div>
                  <p className="label mt-3">Look {l.index} — {l.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mt-28 border-t border-ink/10 pb-28 pt-20" aria-labelledby="related-title">
        <div className="px-gutter flex items-end justify-between">
          <h2 id="related-title" className="font-display text-[clamp(30px,3.1vw,50px)]">You may also like</h2>
          <Link href="/shop" className="label link-u pb-2">Shop all →</Link>
        </div>
        <div className="px-gutter mt-10 grid grid-cols-2 gap-x-3 gap-y-12 lg:grid-cols-4">
          {related.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
