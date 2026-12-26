"use client";

import dynamic from "next/dynamic";
import { StaticFallbackBackdrop } from "./StaticFallbackBackdrop";

const SystemCanvas = dynamic(() => import("./SystemCanvas"), {
  ssr: false,
  loading: () => <StaticFallbackBackdrop />,
});

export function SystemCanvasLoader() {
  return <SystemCanvas />;
}
