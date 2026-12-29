"use client";

import dynamic from "next/dynamic";

const LayersCanvas = dynamic(() => import("./LayersCanvas"), {
  ssr: false,
});

export function LayersCanvasLoader() {
  return <LayersCanvas />;
}
