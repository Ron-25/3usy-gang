export function ShopSkeleton() {
  return (
    <div aria-hidden>
      <div className="h-14 border-y border-ink/10" />
      <div className="px-gutter grid grid-cols-2 gap-x-3 gap-y-12 pb-28 pt-10 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[3/4] animate-pulse bg-ash" />
            <div className="mt-3 h-3 w-2/3 bg-ash" />
          </div>
        ))}
      </div>
    </div>
  );
}
