"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const LayersCanvas = dynamic(() => import("./LayersCanvas"), {
  ssr: false,
});

export function LayersCanvasLoader() {
  const [shouldLoadDesktop3D, setShouldLoadDesktop3D] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isDesktop && !reducedMotion) {
      const timer = setTimeout(() => setShouldLoadDesktop3D(true), 80);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!shouldLoadDesktop3D) {
    return null;
  }

  return <LayersCanvas />;
}
