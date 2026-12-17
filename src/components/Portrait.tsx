/** Responsive portrait with AVIF/WebP sources and a JPEG fallback. */
export function Portrait({
  alt,
  sizes,
  priority = false,
  className,
  name = "nicemon-jose",
  width = 900,
  height = 1200,
}: {
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** File base name in /images, e.g. "nicemon-jose-hero" */
  name?: string;
  width?: number;
  height?: number;
}) {
  const set = (ext: string) => [480, 720, 900].map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${name}.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
