import type { Category, Collection, Look } from "@/lib/types";

/** DEMO CONTENT — categories, collections, lookbook and brand copy. */

export const categories: Category[] = [
  { slug: "tees", name: "Tees", index: "01", blurb: "Heavyweight jersey, cut wide.", image: { src: "/images/categories/tees.webp", alt: "Stack of folded heavyweight tees on concrete" } },
  { slug: "hoodies", name: "Hoodies", index: "02", blurb: "480 GSM fleece. Hood up.", image: { src: "/images/categories/hoodies.webp", alt: "Black hoodie on a mannequin in a concrete stairwell" } },
  { slug: "pants", name: "Cargo", index: "03", blurb: "Wide legs, deep pockets.", image: { src: "/images/categories/pants.webp", alt: "Black cargo pants hanging in a parking garage" } },
  { slug: "denim", name: "Denim", index: "04", blurb: "Rigid, washed, stacked.", image: { src: "/images/categories/denim.webp", alt: "Washed wide-leg jeans draped over a steel chair" } },
  { slug: "headwear", name: "Headwear", index: "05", blurb: "Caps and knits, unbranded.", image: { src: "/images/categories/headwear.webp", alt: "Black cap and charcoal beanie on a concrete cube" } },
];

export const collections: Collection[] = [
  {
    slug: "drop-01",
    name: "Built Different",
    eyebrow: "Drop 01 — FW26",
    description:
      "Shot after midnight on level B3. Heavyweight fleece, ripstop cargo and fractured prints, released in one run.",
    image: { src: "/images/campaigns/hero-garage.webp", alt: "Three figures in oversized black streetwear in an underground garage" },
    imagePortrait: { src: "/images/campaigns/hero-garage-portrait.webp", alt: "Two figures in a dark concrete garage", width: 864, height: 1536 },
  },
  {
    slug: "underground",
    name: "Underground",
    eyebrow: "Series 02",
    description: "Prints pulled from cracked walls and parking-lot posters. Faded, torn, made to be worn hard.",
    image: { src: "/images/campaigns/spiral-ramp.webp", alt: "A lone figure on a spiral concrete parking ramp" },
    imagePortrait: { src: "/images/lookbook/look-02.webp", alt: "Figure in a concrete tunnel wearing a black hoodie" },
  },
  {
    slug: "after-hours",
    name: "After Hours",
    eyebrow: "Series 03",
    description: "Washed blacks and smoke greys for the hours nobody photographs.",
    image: { src: "/images/campaigns/concrete-stairs.webp", alt: "A figure on monumental brutalist stairs" },
    imagePortrait: { src: "/images/lookbook/look-05.webp", alt: "Figure on a rooftop parking deck at blue hour" },
  },
  {
    slug: "essentials",
    name: "Essentials",
    eyebrow: "Permanent",
    description: "The uniform. Tees, hoodies and caps we never stop making.",
    image: { src: "/images/campaigns/still-life-hook.webp", alt: "Black hoodie hanging on a concrete wall with a folded tee and cap" },
    imagePortrait: { src: "/images/categories/tees.webp", alt: "Folded tees on concrete" },
  },
];

export const looks: Look[] = [
  { id: "l1", index: "01", title: "Level B3", location: "Underground garage", image: { src: "/images/lookbook/look-01.webp", alt: "Mannequin in a charcoal hoodie and cargo pants in a dark garage" }, productSlugs: ["midnight-oversized-hoodie", "shadow-cargo-pants", "signature-cap"] },
  { id: "l2", index: "02", title: "Corridor", location: "Service tunnel", image: { src: "/images/lookbook/look-02.webp", alt: "Mannequin in a black hoodie in a concrete tunnel" }, productSlugs: ["after-hours-hoodie", "shadow-cargo-pants"] },
  { id: "l3", index: "03", title: "Noon", location: "East wall", image: { src: "/images/lookbook/look-03.webp", alt: "Mannequin in a grey hoodie and washed denim against a sunlit wall" }, productSlugs: ["concrete-hoodie", "relaxed-wide-leg-denim", "signature-cap"] },
  { id: "l4", index: "04", title: "Studio 4", location: "Stone backdrop", image: { src: "/images/lookbook/look-04.webp", alt: "Mannequin in a bone tee and wide black denim in a studio" }, productSlugs: ["heavyweight-boxy-tee", "relaxed-wide-leg-denim"] },
  { id: "l5", index: "05", title: "Blue Hour", location: "Roof level", image: { src: "/images/lookbook/look-05.webp", alt: "Mannequin in a hoodie on a rooftop parking deck" }, productSlugs: ["midnight-oversized-hoodie", "shadow-cargo-pants", "signature-cap"] },
  { id: "l6", index: "06", title: "Back to Back", location: "Studio 4", image: { src: "/images/lookbook/look-06.webp", alt: "Two mannequins back to back under a spotlight" }, productSlugs: ["distressed-graphic-tee", "after-hours-hoodie", "relaxed-wide-leg-denim"] },
];

export const site = {
  name: "3usy Gang",
  tagline: "Built Different.",
  currency: "USD",
  freeShippingThreshold: 250,
  announcements: [
    "Drop 01 — Built Different — available now",
    "Free worldwide shipping over $250",
    "Every piece made in limited runs",
    "Returns within 30 days",
  ],
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Drop 01", href: "/collections/drop-01" },
    { label: "Collections", href: "/collections" },
    { label: "Lookbook", href: "/lookbook" },
    { label: "Story", href: "/about" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};
