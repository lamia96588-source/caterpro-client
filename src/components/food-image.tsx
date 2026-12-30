"use client";

import { cn } from "cn";
import { UtensilsCrossed } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface Props {
  src?: string;
  alt?: string;
  sizes: string;
  className?: string;
  preload?: boolean;
}

/**
 * Fills its parent, which needs `relative` and a size. Managers paste their own
 * image links, so a broken link shows a plate icon and not a broken picture.
 */
export function FoodImage({ src, alt = "", sizes, className, preload }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || src === failedSrc) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-muted text-muted-foreground">
        <UtensilsCrossed className="size-1/4 max-w-12" strokeWidth={1.25} aria-hidden="true" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      unoptimized={!src.startsWith("/")}
      onError={() => setFailedSrc(src)}
      className={cn("object-cover", className)}
    />
  );
}
