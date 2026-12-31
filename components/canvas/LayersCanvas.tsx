"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { useMediaQuery } from "@/lib/useMediaQuery";
import {
  getActiveLayer,
  layersProgressRef,
  pointerRef,
  scrollProgressRef,
} from "@/lib/scrollProgress";
import { ProductLayers3D } from "./ProductLayers3D";

const LABELS = [
  { id: "interface", text: "01 · Interface" },
  { id: "api", text: "02 · API" },
  { id: "ai", text: "03 · AI" },
  { id: "database", text: "04 · Database" },
];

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
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onVisibilityChange = () => setIsHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!canRender3D || !isDesktop) return;
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [canRender3D, isDesktop]);

  // Update container visibility + thin real-HTML label vertical alignment & highlight via DOM refs
  useEffect(() => {
    if (!canRender3D || !isDesktop) return;

    let rafId = 0;
    const mountTime = performance.now();
    const syncOverlay = () => {
      const el = wrapperRef.current;
      if (el) {
        const hero = document.getElementById("hero");
        const build = document.getElementById("how-i-build");
        const contact = document.getElementById("contact");

        const inView = (target: HTMLElement | null) => {
          if (!target) return false;
          const r = target.getBoundingClientRect();
          return (
            r.top < window.innerHeight * 0.72 &&
            r.bottom > window.innerHeight * 0.25
          );
        };

        const visible = inView(hero) || inView(build) || inView(contact);
        el.style.opacity = visible ? "1" : "0";
      }

      const introT = Math.min(1, (performance.now() - mountTime) / 1600);
      const introSpread = Math.pow(1 - introT, 3);
      const lp = Math.max(0, Math.min(1, layersProgressRef.current));
      const sp = Math.max(0, Math.min(1, scrollProgressRef.current));
      const inBuild = lp > 0.02 && lp < 0.98 && sp < 0.86;
      const activeIdx = getActiveLayer();
      const gapPx = inBuild
        ? 28 + Math.sin(lp * Math.PI) * 52
        : 26 + introSpread * 52;

      labelRefs.current.forEach((lbl, idx) => {
        if (!lbl) return;
        const offset = idx - 1.5;
        lbl.style.transform = `translateY(${offset * gapPx}px)`;
        const isLit = activeIdx === idx && inBuild;
        lbl.style.color = isLit ? "#2743E3" : "#5F6066";
        lbl.style.fontWeight = isLit ? "600" : "400";
      });

      rafId = requestAnimationFrame(syncOverlay);
    };

    rafId = requestAnimationFrame(syncOverlay);
    return () => cancelAnimationFrame(rafId);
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
        shadows
        camera={{ position: [0, 0.35, 7.0], fov: 42, near: 0.1, far: 40 }}
        dpr={[1, 1.5]}
        frameloop={isHidden ? "never" : "always"}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.05} />
        <directionalLight
          castShadow
          position={[4, 7, 5]}
          intensity={1.35}
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-4, -2, 3]} intensity={0.35} />
        <ProductLayers3D />
        <ContactShadows
          position={[0, -1.85, 0]}
          opacity={0.22}
          scale={8}
          blur={2.6}
          far={5}
        />
      </Canvas>

      {/* Thin labels in real HTML aligned beside the 3D slabs */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-end pointer-events-none">
        {LABELS.map((label, idx) => (
          <div
            key={label.id}
            ref={(el) => {
              labelRefs.current[idx] = el;
            }}
            className="font-mono text-[11px] tracking-wide whitespace-nowrap transition-colors duration-200"
            style={{ color: "#5F6066" }}
          >
            {label.text}
          </div>
        ))}
      </div>
    </div>
  );
}
