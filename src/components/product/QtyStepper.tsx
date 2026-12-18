"use client";

export function QtyStepper({ value, onChange, max = 10, label }: { value: number; onChange: (n: number) => void; max?: number; label: string }) {
  return (
    <div className="inline-flex h-9 items-center border border-ink/20" role="group" aria-label={`Quantity for ${label}`}>
      <button className="h-full w-9 text-lg leading-none hover:bg-ink/5" onClick={() => onChange(value - 1)} aria-label="Decrease quantity">
        −
      </button>
      <span className="w-7 text-center text-[13px] tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        className="h-full w-9 text-lg leading-none hover:bg-ink/5 disabled:opacity-30"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
