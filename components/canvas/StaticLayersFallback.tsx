import React from "react";
import Image from "next/image";

export function StaticLayersFallback({ separated = false }: { separated?: boolean }) {
  return (
    <div
      className={`relative w-full max-w-sm ${
        separated ? "aspect-square" : "aspect-[640/660]"
      } rounded-sm overflow-hidden bg-background`}
    >
      <Image
        src="/images/layers-still.webp"
        alt="Four software architecture layers: Interface, API, AI, and Database"
        fill
        sizes="(max-width: 1024px) 90vw, 384px"
        className="object-contain"
        priority={!separated}
      />
    </div>
  );
}
