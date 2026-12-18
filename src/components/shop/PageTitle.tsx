import { LineReveal, Reveal } from "@/components/ui/Reveal";

export function PageTitle({ eyebrow, title, description, count }: { eyebrow: string; title: string; description?: string; count?: number }) {
  return (
    <header className="px-gutter grid gap-6 pb-10 pt-[calc(var(--header-h)+56px)] lg:grid-cols-12 lg:pt-[calc(var(--header-h)+80px)]">
      <div className="lg:col-span-8">
        <Reveal>
          <p className="label text-ink/60">
            {eyebrow}
            {typeof count === "number" && <span className="ml-3 tabular-nums">[{count}]</span>}
          </p>
        </Reveal>
        <h1 className="font-display mt-5 text-[clamp(40px,6.8vw,114px)]">
          <LineReveal lines={[title]} immediate delay={0.2} />
        </h1>
      </div>
      {description && (
        <Reveal delay={0.2} className="self-end lg:col-span-4">
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/70 lg:ml-auto">{description}</p>
        </Reveal>
      )}
    </header>
  );
}
