import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/format";

type Variant = "solid" | "inverse" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  solid: "bg-ink text-bone hover:bg-carbon",
  inverse: "bg-bone text-ink hover:bg-paper",
  outline: "border border-current hover:bg-ink hover:text-bone hover:border-ink",
  ghost: "",
};

const base =
  "group/btn relative inline-flex h-12 items-center justify-center gap-3 overflow-hidden px-7 label !text-[11.5px] !tracking-[0.12em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40";

function Inner({ children }: { children: ReactNode }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-translate-y-full">{children}</span>
      <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-y-0">
        {children}
      </span>
    </span>
  );
}

export function Button({ variant = "solid", className, children, ...rest }: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button className={cn(base, styles[variant], className)} {...rest}>
      <Inner>{children}</Inner>
    </button>
  );
}

export function ButtonLink({ variant = "solid", className, children, ...rest }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link className={cn(base, styles[variant], className)} {...rest}>
      <Inner>{children}</Inner>
    </Link>
  );
}
