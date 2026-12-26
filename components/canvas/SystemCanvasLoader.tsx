"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { StaticFallbackBackdrop } from "./StaticFallbackBackdrop";

const SystemCanvas = dynamic(() => import("./SystemCanvas"), {
  ssr: false,
  loading: () => <StaticFallbackBackdrop />,
});

export function SystemCanvasLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    // Defer heavy WebGL init slightly on mobile so first paint & interactivity stay unblocked
    const delay = isMobile ? 1200 : 100;
    const timer = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) {
    return <StaticFallbackBackdrop />;
  }

  return <SystemCanvas />;
}
