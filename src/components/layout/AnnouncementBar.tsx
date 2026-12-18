import { site } from "@/data/content";

export function AnnouncementBar() {
  const items = [...site.announcements, ...site.announcements];
  return (
    <div className="relative z-[60] h-8 overflow-hidden bg-ink text-bone" aria-label="Announcements">
      <div className="flex h-full w-max animate-marquee items-center motion-reduce:animate-none">
        {items.map((t, i) => (
          <span key={i} className="label flex items-center whitespace-nowrap px-8 !text-[10.5px] text-bone/85" aria-hidden={i >= site.announcements.length}>
            <span className="mr-8 inline-block h-1 w-1 bg-bone/60" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
