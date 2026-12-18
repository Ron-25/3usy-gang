"use client";

import { motion } from "motion/react";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useHydrated } from "@/lib/hooks";
import { cn } from "@/lib/format";

export function WishlistButton({ productId, name, className, withLabel = false }: { productId: string; name: string; className?: string; withLabel?: boolean }) {
  const hydrated = useHydrated();
  const active = useWishlist((s) => s.ids.includes(productId)) && hydrated;
  const toggle = useWishlist((s) => s.toggle);
  const notify = useUI((s) => s.notify);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
        notify(active ? "Removed from saved" : "Saved for later");
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from saved items` : `Save ${name}`}
      className={cn("inline-flex items-center gap-2", className)}
    >
      <motion.svg width="18" height="18" viewBox="0 0 24 24" aria-hidden animate={{ scale: active ? [1, 1.25, 1] : 1 }} transition={{ duration: 0.35 }}>
        <path
          d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </motion.svg>
      {withLabel && <span className="label">{active ? "Saved" : "Save"}</span>}
    </button>
  );
}
