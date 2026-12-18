import { getImageProps } from "next/image";

/**
 * Art-directed responsive image: a landscape source for ≥768px and a portrait
 * source below. Only the matching file is downloaded.
 */
export function ArtDirectedImage({
  desktop,
  mobile,
  alt,
  className,
  priority = false,
}: {
  desktop: { src: string; width: number; height: number };
  mobile: { src: string; width: number; height: number };
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const common = { alt, sizes: "100vw", quality: 85 };
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, ...desktop });
  const {
    props: { srcSet: mobileSet, ...rest },
  } = getImageProps({ ...common, ...mobile, loading: priority ? "eager" : "lazy", fetchPriority: priority ? "high" : undefined });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSet} sizes="100vw" />
      <source media="(max-width: 767px)" srcSet={mobileSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...rest} className={className} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    </picture>
  );
}
