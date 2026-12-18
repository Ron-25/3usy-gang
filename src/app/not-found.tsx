import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="px-gutter flex min-h-[80svh] flex-col justify-end pb-20 pt-[calc(var(--header-h)+60px)]">
      <p className="label text-ink/60">Error 404 — Level not found</p>
      <h1 className="font-display mt-6 text-[clamp(60px,13.6vw,236px)]">Lost.</h1>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <p className="max-w-sm text-[15px] text-ink/70">This page doesn&apos;t exist, or it sold out and took the URL with it.</p>
        <ButtonLink href="/shop">Back to the shop</ButtonLink>
      </div>
    </div>
  );
}
