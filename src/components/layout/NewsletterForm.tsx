"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/format";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm({ tone = "dark", source = "footer" }: { tone?: "dark" | "light"; source?: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email)) {
      setError("Enter a valid email address.");
      setState("error");
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, source }) });
      if (!res.ok) throw new Error((await res.json()).error ?? "Something went wrong.");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  return (
    <div className={cn(tone === "dark" ? "text-bone" : "text-ink")}>
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.p key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-3 text-[15px]" role="status">
            You&apos;re in. Early access to the next drop lands in your inbox first.
          </motion.p>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="flex items-end gap-4">
            <div className="flex-1">
              <label htmlFor={`nl-${source}`} className="sr-only">Email address</label>
              <input
                id={`nl-${source}`}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (state === "error") setState("idle");
                }}
                aria-invalid={state === "error"}
                aria-describedby={state === "error" ? `nl-err-${source}` : undefined}
                className="field"
              />
            </div>
            <button type="submit" disabled={state === "loading"} className="label link-u shrink-0 pb-3 disabled:opacity-50">
              {state === "loading" ? "Joining…" : "Join →"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
      {state === "error" && (
        <p id={`nl-err-${source}`} className="label mt-2 text-[#e5484d]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
