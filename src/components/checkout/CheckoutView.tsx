"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart, cartTotals } from "@/store/cart";
import { getProductById } from "@/lib/catalog";
import { formatPrice, cn } from "@/lib/format";
import { useHydrated } from "@/lib/hooks";
import { site } from "@/data/content";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field } from "./ContactForm";
import type { CartLine } from "@/lib/types";

type Step = 0 | 1 | 2;
const STEPS = ["Information", "Shipping", "Payment"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SHIPPING = [
  { id: "standard", label: "Standard", eta: "4–7 business days", price: 12 },
  { id: "express", label: "Express", eta: "1–3 business days", price: 28 },
];
const CODES: Record<string, number> = { GANG10: 0.1 };

export function CheckoutView() {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const [step, setStep] = useState<Step>(0);
  const [info, setInfo] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ship, setShip] = useState("standard");
  const [pay, setPay] = useState("card");
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState<{ code: string; rate: number } | null>(null);
  const [codeError, setCodeError] = useState("");
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState<{ id: string; lines: CartLine[]; total: number; email: string } | null>(null);

  const { subtotal, count } = cartTotals(hydrated ? lines : []);
  const discountAmt = discount ? Math.round(subtotal * discount.rate) : 0;
  const shipCost = step === 0 ? null : subtotal - discountAmt >= site.freeShippingThreshold && ship === "standard" ? 0 : SHIPPING.find((s) => s.id === ship)!.price;
  const tax = Math.round((subtotal - discountAmt) * 0.07);
  const total = subtotal - discountAmt + (shipCost ?? 0) + tax;

  if (!hydrated) return <div className="min-h-[80svh]" />;

  if (order) return <Success order={order} />;

  if (lines.length === 0) {
    return (
      <div className="px-gutter flex min-h-[80svh] flex-col justify-end gap-8 pb-24 pt-[calc(var(--header-h)+60px)]">
        <h1 className="font-display text-[clamp(45px,8.1vw,124px)]">Bag empty.</h1>
        <ButtonLink href="/shop" className="self-start">Back to the shop</ButtonLink>
      </div>
    );
  }

  const validateInfo = (form: HTMLFormElement) => {
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const e: Record<string, string> = {};
    if (!EMAIL.test(d.email ?? "")) e.email = "Enter a valid email.";
    (["firstName", "lastName", "address", "city", "zip", "country"] as const).forEach((k) => {
      if (!d[k]?.trim()) e[k] = "Required.";
    });
    setErrors(e);
    if (!Object.keys(e).length) {
      setInfo(d);
      setStep(1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const placeOrder = async () => {
    setPlacing(true);
    // Integration point: create a PaymentIntent / Checkout Session with your provider here.
    await new Promise((r) => setTimeout(r, 1200));
    const id = `3G-${Date.now().toString().slice(-6)}`;
    setOrder({ id, lines: [...lines], total, email: info.email });
    clear();
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="px-gutter grid gap-12 pb-28 pt-[calc(var(--header-h)+48px)] lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h1 className="font-display text-[clamp(35px,5vw,79px)]">Checkout</h1>
        <p className="label mt-4 inline-block bg-ink px-3 py-2 text-bone">Demo mode — no payment will be taken</p>

        <ol className="mt-10 flex gap-6 border-b border-ink/15 pb-4" aria-label="Checkout steps">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                disabled={i > step}
                onClick={() => setStep(i as Step)}
                aria-current={i === step ? "step" : undefined}
                className={cn("label transition-colors", i === step ? "text-ink" : i < step ? "text-ink/60 hover:text-ink" : "text-ink/30")}
              >
                {String(i + 1).padStart(2, "0")} {s}
              </button>
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.form
              key="info"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                validateInfo(e.currentTarget);
              }}
              className="mt-10 grid gap-6 sm:grid-cols-2"
            >
              <p className="label text-ink/60 sm:col-span-2">Contact</p>
              <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} defaultValue={info.email} className="sm:col-span-2" />
              <p className="label mt-6 text-ink/60 sm:col-span-2">Shipping address</p>
              <Field name="firstName" label="First name" autoComplete="given-name" error={errors.firstName} defaultValue={info.firstName} />
              <Field name="lastName" label="Last name" autoComplete="family-name" error={errors.lastName} defaultValue={info.lastName} />
              <Field name="address" label="Address" autoComplete="street-address" error={errors.address} defaultValue={info.address} className="sm:col-span-2" />
              <Field name="city" label="City" autoComplete="address-level2" error={errors.city} defaultValue={info.city} />
              <Field name="zip" label="Postal code" autoComplete="postal-code" error={errors.zip} defaultValue={info.zip} />
              <div className="sm:col-span-2">
                <label htmlFor="country" className="label text-ink/60">Country</label>
                <select id="country" name="country" autoComplete="country-name" defaultValue={info.country ?? "United States"} className="field cursor-pointer">
                  {["United States", "Canada", "Mexico", "Panama", "Colombia", "Spain", "United Kingdom", "France", "Germany", "Japan"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <Field name="phone" label="Phone (optional)" type="tel" autoComplete="tel" defaultValue={info.phone} className="sm:col-span-2" />
              <div className="mt-4 flex items-center justify-between gap-4 sm:col-span-2">
                <Link href="/shop" className="label link-u">← Continue shopping</Link>
                <Button type="submit">Continue to shipping</Button>
              </div>
            </motion.form>
          )}

          {step === 1 && (
            <motion.div key="ship" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }} className="mt-10">
              <Summary info={info} onEdit={() => setStep(0)} />
              <fieldset className="mt-10">
                <legend className="label mb-4 text-ink/60">Shipping method</legend>
                <div className="grid gap-2">
                  {SHIPPING.map((s) => {
                    const free = s.id === "standard" && subtotal - discountAmt >= site.freeShippingThreshold;
                    return (
                      <label key={s.id} className={cn("flex cursor-pointer items-center justify-between border px-5 py-4 transition-colors", ship === s.id ? "border-ink" : "border-ink/15 hover:border-ink/40")}>
                        <span className="flex items-center gap-4">
                          <input type="radio" name="ship" value={s.id} checked={ship === s.id} onChange={() => setShip(s.id)} className="accent-[#0b0b0b]" />
                          <span>
                            <span className="block text-[14px]">{s.label}</span>
                            <span className="label text-ink/60">{s.eta}</span>
                          </span>
                        </span>
                        <span className="text-[14px] tabular-nums">{free ? "Free" : formatPrice(s.price)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <div className="mt-10 flex items-center justify-between">
                <button onClick={() => setStep(0)} className="label link-u">← Back</button>
                <Button onClick={() => setStep(2)}>Continue to payment</Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="pay" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }} className="mt-10">
              <Summary info={info} ship={SHIPPING.find((s) => s.id === ship)!.label} onEdit={() => setStep(0)} />
              <fieldset className="mt-10">
                <legend className="label mb-4 text-ink/60">Payment</legend>
                <div className="grid gap-2">
                  {[
                    { id: "card", label: "Credit / debit card" },
                    { id: "paypal", label: "PayPal" },
                    { id: "applepay", label: "Apple Pay" },
                  ].map((m) => (
                    <label key={m.id} className={cn("flex cursor-pointer items-center gap-4 border px-5 py-4 transition-colors", pay === m.id ? "border-ink" : "border-ink/15 hover:border-ink/40")}>
                      <input type="radio" name="pay" value={m.id} checked={pay === m.id} onChange={() => setPay(m.id)} className="accent-[#0b0b0b]" />
                      <span className="text-[14px]">{m.label}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-4 border border-dashed border-ink/30 p-5 text-sm text-ink/65">
                  This is a demonstration storefront. No payment details are collected and no charge is made. In production, the secure payment form from your provider (e.g. Stripe, PayPal) renders here.
                </div>
              </fieldset>
              <div className="mt-10 flex items-center justify-between gap-4">
                <button onClick={() => setStep(1)} className="label link-u">← Back</button>
                <Button onClick={placeOrder} disabled={placing} className="h-14 px-10">
                  {placing ? "Placing order…" : `Place demo order — ${formatPrice(total)}`}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Order summary */}
      <aside className="lg:col-span-4 lg:col-start-9">
        <div className="bg-paper/60 p-6 lg:sticky lg:top-[calc(var(--header-h)+56px)]">
          <p className="label flex justify-between text-ink/60">
            <span>Order summary</span>
            <span>{count} items</span>
          </p>
          <ul className="mt-5 divide-y divide-ink/10">
            {lines.map((l) => {
              const p = getProductById(l.productId);
              if (!p) return null;
              return (
                <li key={`${l.productId}-${l.size}`} className="flex gap-4 py-4">
                  <div className="relative aspect-[3/4] w-16 shrink-0 bg-ash">
                    <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="64px" className="object-cover" />
                    <span className="label absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center bg-ink !text-[10px] text-bone">{l.quantity}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] leading-tight">{p.name}</p>
                    <p className="label mt-1 text-ink/60">{p.color.name} / {l.size}</p>
                  </div>
                  <p className="text-[13px] tabular-nums">{formatPrice(p.price * l.quantity)}</p>
                </li>
              );
            })}
          </ul>
          <form
            className="mt-4 flex items-end gap-3 border-t border-ink/10 pt-4"
            onSubmit={(e) => {
              e.preventDefault();
              const c = code.trim().toUpperCase();
              if (CODES[c]) {
                setDiscount({ code: c, rate: CODES[c] });
                setCodeError("");
              } else setCodeError("That code isn't valid. Try GANG10.");
            }}
          >
            <div className="flex-1">
              <label htmlFor="code" className="sr-only">Discount code</label>
              <input id="code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Discount code" className="field" />
            </div>
            <button type="submit" className="label link-u pb-3">Apply</button>
          </form>
          {codeError && <p className="label mt-2 text-[#b3261e]">{codeError}</p>}
          <dl className="mt-6 space-y-2 text-[14px]">
            <Row k="Subtotal" v={formatPrice(subtotal)} />
            {discount && <Row k={`Discount (${discount.code})`} v={`−${formatPrice(discountAmt)}`} />}
            <Row k="Shipping" v={shipCost === null ? "Next step" : shipCost === 0 ? "Free" : formatPrice(shipCost)} />
            <Row k="Estimated tax" v={formatPrice(tax)} />
            <div className="flex items-baseline justify-between border-t border-ink pt-4">
              <dt className="label">Total</dt>
              <dd className="text-2xl tabular-nums">{formatPrice(total)}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-ink/60">{k}</dt>
      <dd className="tabular-nums">{v}</dd>
    </div>
  );
}

function Summary({ info, ship, onEdit }: { info: Record<string, string>; ship?: string; onEdit: () => void }) {
  return (
    <div className="divide-y divide-ink/10 border border-ink/15 text-[14px]">
      <div className="flex justify-between gap-4 px-5 py-3">
        <span className="label w-20 shrink-0 text-ink/60">Contact</span>
        <span className="flex-1 truncate">{info.email}</span>
        <button onClick={onEdit} className="label link-u">Edit</button>
      </div>
      <div className="flex justify-between gap-4 px-5 py-3">
        <span className="label w-20 shrink-0 text-ink/60">Ship to</span>
        <span className="flex-1 truncate">{[info.address, info.city, info.zip, info.country].filter(Boolean).join(", ")}</span>
        <button onClick={onEdit} className="label link-u">Edit</button>
      </div>
      {ship && (
        <div className="flex gap-4 px-5 py-3">
          <span className="label w-20 shrink-0 text-ink/60">Method</span>
          <span>{ship}</span>
        </div>
      )}
    </div>
  );
}

function Success({ order }: { order: { id: string; lines: CartLine[]; total: number; email: string } }) {
  return (
    <div className="px-gutter grid min-h-[80svh] content-end gap-10 pb-24 pt-[calc(var(--header-h)+60px)] lg:grid-cols-12">
      <div className="lg:col-span-8">
        <p className="label text-ink/60">Order {order.id} — confirmed (demo)</p>
        <h1 className="font-display mt-6 text-[clamp(45px,8.1vw,136px)]">You&apos;re in<br />the gang.</h1>
        <p className="mt-6 max-w-md text-[15px] text-ink/70">
          A confirmation would be sent to <strong>{order.email}</strong>. Your order ships within 24 hours. Total charged in a live store: {formatPrice(order.total)}.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/shop">Keep shopping</ButtonLink>
          <ButtonLink href="/lookbook" variant="outline">View the lookbook</ButtonLink>
        </div>
      </div>
      <ul className="flex gap-2 self-end lg:col-span-4">
        {order.lines.slice(0, 3).map((l) => {
          const p = getProductById(l.productId);
          return p ? (
            <li key={`${l.productId}-${l.size}`} className="relative aspect-[3/4] flex-1 bg-ash">
              <Image src={p.images[0].src} alt={p.name} fill sizes="140px" className="object-cover" />
            </li>
          ) : null;
        })}
      </ul>
    </div>
  );
}
