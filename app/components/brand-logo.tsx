"use client";

import Image from "next/image";
import { useState } from "react";

type BrandLogoProps = {
  alt: string;
  className?: string;
  height: number;
  priority?: boolean;
  src: string;
  width: number;
};

const FALLBACK_LOGO_SRC = "/brand-fallback.svg";

export function BrandLogo({
  alt,
  className,
  height,
  priority = false,
  src,
  width,
}: BrandLogoProps) {
  const [imageSrc, setImageSrc] = useState(src);

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      unoptimized={imageSrc.startsWith("http")}
      className={className}
      onError={() => {
        if (imageSrc !== FALLBACK_LOGO_SRC) {
          setImageSrc(FALLBACK_LOGO_SRC);
        }
      }}
    />
  );
}
