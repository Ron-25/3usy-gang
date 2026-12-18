import { cn } from "@/lib/format";

/**
 * Provisional 3USY GANG wordmark.
 * Ultra-condensed heavy caps with a hairline "slash" separator —
 * built from type so it stays crisp at any size until a final logo exists.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline font-display !font-semibold leading-none !tracking-[-0.06em]", className)} aria-label="3usy Gang">
      <span aria-hidden>3USY</span>
      <span aria-hidden className="mx-[0.16em] inline-block h-[0.72em] w-[0.07em] translate-y-[0.02em] skew-x-[-18deg] bg-current" />
      <span aria-hidden>GANG</span>
    </span>
  );
}

/** Full-bleed wordmark that always fills its container width exactly. */
export function WordmarkFill({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 160" className={cn("block w-full", className)} role="img" aria-label="3usy Gang">
      <text
        x="0"
        y="148"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        style={{ fontFamily: "var(--font-geist)", fontWeight: 600, fontSize: 200, letterSpacing: "-0.06em" }}
      >
        3USY GANG
      </text>
    </svg>
  );
}
