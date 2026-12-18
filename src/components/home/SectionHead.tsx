import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/format";

export function SectionHead({ eyebrow, title, link, className, tone = "ink" }: { eyebrow: string; title: string; link?: { href: string; label: string }; className?: string; tone?: "ink" | "bone" }) {
  return (
    <div className={cn("px-gutter flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between", className)}>
      <Reveal>
        <p className={cn("label", tone === "ink" ? "text-ink/60" : "text-bone/60")}>{eyebrow}</p>
        <h2 className="font-display mt-4 text-[clamp(30px,4.3vw,69px)]">{title}</h2>
      </Reveal>
      {link && (
        <Reveal delay={0.1}>
          <Link href={link.href} className="label link-u pb-2">
            {link.label} →
          </Link>
        </Reveal>
      )}
    </div>
  );
}
