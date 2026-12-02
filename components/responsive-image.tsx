import type { CSSProperties } from "react";
import { manifest, type PhotoName } from "@/lib/images";

type ResponsiveImageProps = {
  name: PhotoName;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  objectPosition?: CSSProperties["objectPosition"];
};

export function ResponsiveImage({
  name,
  alt,
  sizes,
  className,
  eager = false,
  objectPosition,
}: ResponsiveImageProps) {
  const image = manifest[name];
  const largest = image.variants[image.variants.length - 1];
  const srcSet = image.variants
    .map((variant) => `${variant.src} ${variant.width}w`)
    .join(", ");
  const avifSrcSet = image.variants
    .map((variant) => ("avif" in variant ? `${variant.avif} ${variant.width}w` : ""))
    .filter(Boolean)
    .join(", ");

  return (
    <picture className="responsive-picture">
      {avifSrcSet ? <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} /> : null}
      <img
        src={largest.src}
        srcSet={srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className={className}
        style={{ objectPosition }}
      />
    </picture>
  );
}
