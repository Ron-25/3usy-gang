"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [ticket, setTicket] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Tell us your name.";
    if (!EMAIL.test(data.email ?? "")) next.email = "Enter a valid email address.";
    if ((data.message ?? "").trim().length < 10) next.message = "A few more words, please (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setTicket(json.ticket);
      setState("sent");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="border-t border-ink pt-8">
        <p className="font-display text-4xl">Message received.</p>
        <p className="mt-4 max-w-md text-[15px] text-ink/70">Your reference is <strong className="font-mono">{ticket}</strong>. We reply within 24 hours, Monday to Friday.</p>
        <button onClick={() => setState("idle")} className="label link-u mt-8">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <Field name="name" label="Name" autoComplete="name" error={errors.name} />
      <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <div className="sm:col-span-2">
        <label htmlFor="topic" className="label text-ink/60">Topic</label>
        <select id="topic" name="topic" className="field cursor-pointer">
          <option>Order & shipping</option>
          <option>Returns & exchanges</option>
          <option>Product & sizing</option>
          <option>Wholesale</option>
          <option>Press</option>
        </select>
      </div>
      <Field name="order" label="Order number (optional)" className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <label htmlFor="message" className="label text-ink/60">Message</label>
        <textarea id="message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} className="field resize-none" />
        {errors.message && <p id="message-err" className="label mt-2 text-[#b3261e]">{errors.message}</p>}
      </div>
      {serverError && <p role="alert" className="label text-[#b3261e] sm:col-span-2">{serverError}</p>}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={state === "sending"} className="w-full sm:w-auto">
          {state === "sending" ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}

export function Field({ name, label, type = "text", autoComplete, error, className, defaultValue, placeholder, inputMode }: { name: string; label: string; type?: string; autoComplete?: string; error?: string; className?: string; defaultValue?: string; placeholder?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"] }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label text-ink/60">{label}</label>
      <input id={name} name={name} type={type} autoComplete={autoComplete} defaultValue={defaultValue} placeholder={placeholder} inputMode={inputMode} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} className="field" />
      {error && <p id={`${name}-err`} className="label mt-2 text-[#b3261e]">{error}</p>}
    </div>
  );
}
