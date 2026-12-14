"use client";
import { useState } from "react";
import { Photo } from "./Photo";
import type { Product } from "@/types/product";
export function Gallery({ images, title }: Pick<Product, "images" | "title">) {
  const [active, select] = useState(0);
  return (
    <div>
      <div className="h-72 md:h-96">
        <Photo src={images[active]} title={title} />
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex justify-center gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              aria-label={`View image ${i + 1}`}
              aria-pressed={active === i}
              className="size-16 rounded border-2 border-slate-200 aria-pressed:border-brand"
              onClick={() => select(i)}
            >
              <Photo src={src} title={title} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
