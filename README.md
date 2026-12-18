# 3usy Gang — Storefront (demo)

Luxury streetwear e-commerce built with **Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Motion · Zustand**.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/
  app/                  routes: / · /shop · /shop/[category] · /collections · /collections/[slug]
                        /product/[slug] · /lookbook · /about · /contact · /wishlist · /checkout
                        api/newsletter · api/contact (demo endpoints)
  components/
    layout/             header, mobile menu, search, cart drawer, footer, newsletter, toast
    home/               homepage sections (hero, drop, categories, collections, editorial…)
    product/            card, gallery + zoom viewer, info/variants, quick add, size guide
    shop/               catalog view (filters, sort, search), wishlist
    checkout/           checkout flow, contact form
    ui/                 Reveal animations, Button, Overlay (drawer/modal), Accordion
  data/                 ← DEMO CONTENT: products.ts, content.ts (categories, collections, lookbook, copy)
  lib/catalog.ts        ← data access layer: the only file the UI reads catalog data through
  store/                cart (persisted), wishlist (persisted), UI state
public/images/          campaigns · products · categories · lookbook · details (WebP)
```

## Replacing demo data

1. Edit `src/data/products.ts` / `src/data/content.ts`, keeping the types in `src/lib/types.ts`.
2. To connect a CMS / DB / commerce API (Shopify, Medusa, Sanity…), re-implement the functions in
   `src/lib/catalog.ts` (make them `async` + `"use cache"`); components don't change.
3. Update the slug sets in `src/proxy.ts` (returns real 404s for unknown slugs) to use the same source.

## Integration points (marked in code)

- **Payments** — `components/checkout/CheckoutView.tsx → placeOrder()` (Stripe Checkout / PaymentIntent). No real payments today.
- **Newsletter** — `app/api/newsletter/route.ts` (Klaviyo, Mailchimp…).
- **Contact** — `app/api/contact/route.ts` (Resend, helpdesk…).
- **Inventory** — `Product.stock` per size; the cart already respects available stock.

Demo discount code: `GANG10`.

## Images

All photography is provisional and AI-generated for this demo (Figma AI): product shots, still lifes,
and faceless mannequins in brutalist locations (campaign concept "No faces. Only form.").
No third-party logos. Replace them with the real photoshoot using the same file names and ratios
(products 3:4 · campaigns 16:9 · mobile hero 9:16).
