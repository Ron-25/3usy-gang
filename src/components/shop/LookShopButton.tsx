"use client";

import { useUI } from "@/store/ui";

export function QuickAddTrigger({ slug, name }: { slug: string; name: string }) {
  const openQuickAdd = useUI((s) => s.openQuickAdd);
  return (
    <button onClick={() => openQuickAdd(slug)} className="label link-u shrink-0 py-3 pl-4" aria-label={`Quick add ${name}`}>
      + Add
    </button>
  );
}
