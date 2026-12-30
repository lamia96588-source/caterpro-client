"use client";

import { cn } from "cn";
import { useState } from "react";
import { FoodImage } from "@/components/food-image";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);

  return (
    <div>
      <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-muted">
        <FoodImage
          src={images[current]}
          alt={name}
          preload
          sizes="(min-width: 1024px) 60vw, 100vw"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto p-1">
          {images.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Show image ${index + 1}`}
                aria-pressed={index === current}
                className={cn(
                  "relative block h-18 w-24 overflow-hidden rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring",
                  index === current ? "ring-2 ring-primary" : "opacity-75 hover:opacity-100",
                )}
              >
                <FoodImage src={src} sizes="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
