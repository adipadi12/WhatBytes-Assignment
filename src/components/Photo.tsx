"use client";
import Image from "next/image";
import { useState } from "react";
export function Photo({ src, title }: { src: string; title: string }) {
  const [failed, setFailed] = useState("");
  return failed === src ? (
    <span>Image unavailable</span>
  ) : (
    <Image
      src={src}
      alt={title}
      width={256}
      height={256}
      className="size-full object-contain"
      onError={() => setFailed(src)}
    />
  );
}
