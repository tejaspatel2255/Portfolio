"use client";

import dynamic from "next/dynamic";
import { use3DSupport } from "@/lib/use3DSupport";
import { useMediaQuery } from "@/lib/useMediaQuery";

const LayersCanvas = dynamic(() => import("./LayersCanvas"), {
  ssr: false,
});

export function LayersCanvasLoader() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const can3D = use3DSupport();

  if (!isDesktop || !can3D) {
    return null;
  }

  return <LayersCanvas />;
}
