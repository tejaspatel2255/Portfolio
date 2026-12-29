"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { ProductLayers3D } from "./ProductLayers3D";

function subscribe() {
  return () => {};
}

function getClient3DSupport(): boolean {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reducedMotion) return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export default function LayersCanvas() {
  const canRender3D = useSyncExternalStore(
    subscribe,
    getClient3DSupport,
    () => false
  );
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [isHidden, setIsHidden] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onVisibilityChange = () => setIsHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Show the fixed 3D layers stage on Hero, How I Build, and Contact (hide over full-width sections)
  useEffect(() => {
    if (!canRender3D || !isDesktop) return;

    const updateVisibility = () => {
      const el = wrapperRef.current;
      if (!el) return;

      const hero = document.getElementById("hero");
      const build = document.getElementById("how-i-build");
      const contact = document.getElementById("contact");

      const inView = (target: HTMLElement | null) => {
        if (!target) return false;
        const r = target.getBoundingClientRect();
        return r.top < window.innerHeight * 0.72 && r.bottom > window.innerHeight * 0.25;
      };

      const visible = inView(hero) || inView(build) || inView(contact);
      el.style.opacity = visible ? "1" : "0";
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [canRender3D, isDesktop]);

  if (!canRender3D || !isDesktop) {
    return null;
  }

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="fixed right-0 top-16 w-[44vw] h-[calc(100vh-4rem)] z-10 pointer-events-none transition-opacity duration-300"
      style={{ opacity: 1 }}
    >
      <Canvas
        camera={{ position: [0, 0.25, 6.4], fov: 42, near: 0.1, far: 40 }}
        dpr={[1, 1.5]}
        frameloop={isHidden ? "never" : "always"}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[5, 8, 6]} intensity={1.25} />
        <directionalLight position={[-4, -3, 2]} intensity={0.45} />
        <ProductLayers3D />
      </Canvas>
    </div>
  );
}
