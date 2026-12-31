"use client";

import React, { useSyncExternalStore } from "react";
import { StaticLayersFallback } from "./StaticLayersFallback";

function subscribe() {
  return () => {};
}

function has3DSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroLayersFallbackSlot() {
  const can3D = useSyncExternalStore(subscribe, has3DSupport, () => false);

  return (
    <div
      className={`lg:col-span-5 flex justify-center lg:justify-end ${
        can3D ? "lg:hidden" : ""
      }`}
    >
      <StaticLayersFallback />
    </div>
  );
}
