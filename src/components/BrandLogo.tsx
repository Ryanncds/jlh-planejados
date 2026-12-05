import Image from "next/image";
import { jlhContent } from "@/data/jlh-content";
import { SEASONAL_THEME } from "@/lib/seasonal";

interface BrandLogoProps {
  alt?: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  priority?: boolean;
  unoptimized?: boolean;
  quality?: number;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  hatVariant?: "default" | "compact";
}

export function BrandLogo({
  alt = jlhContent.brand.logo.alt,
  width = jlhContent.brand.logo.width,
  height = jlhContent.brand.logo.height,
  loading,
  priority,
  unoptimized,
  quality,
  sizes,
  className = "h-11 w-11",
  imgClassName = "",
  hatVariant = "default",
}: BrandLogoProps) {
  return (
    <span className={`jlh-logo-wrap ${className}`.trim()}>
      <Image
        src={jlhContent.brand.logo.src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        priority={priority}
        unoptimized={unoptimized}
        quality={quality}
        sizes={sizes}
        className={`h-full w-full aspect-square object-contain ${imgClassName}`.trim()}
      />
      {SEASONAL_THEME.christmas && (
        <Image
          src="/images/santa-hat.svg"
          alt=""
          aria-hidden="true"
          width={120}
          height={96}
          unoptimized
          draggable={false}
          className={
            hatVariant === "compact"
              ? "jlh-santa-hat jlh-santa-hat--compact"
              : "jlh-santa-hat"
          }
        />
      )}
    </span>
  );
}
