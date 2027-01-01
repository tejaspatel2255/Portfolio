"use client";

import React from "react";
import { use3DSupport } from "@/lib/use3DSupport";
import { StaticLayersFallback } from "./StaticLayersFallback";

export function HeroLayersFallbackSlot() {
  const can3D = use3DSupport();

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
