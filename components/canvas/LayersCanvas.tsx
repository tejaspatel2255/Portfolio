"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { useMediaQuery } from "@/lib/useMediaQuery";
import {
  getActiveLayer,
  layerProjectionRef,
  pointerRef,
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
  const [isCanvasInView, setIsCanvasInView] = useState(true);
  const lastInViewRef = useRef(true);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const overlayGridRef = useRef<HTMLDivElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const connectorPathRef = useRef<SVGPathElement>(null);
  const connectorStartDotRef = useRef<SVGCircleElement>(null);
  const connectorEndDotRef = useRef<SVGCircleElement>(null);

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

  // Track whether any 3D-relevant section is in view so we can pause WebGL off-section
  useEffect(() => {
    if (!canRender3D || !isDesktop) return;

    const checkVisible = () => {
      const hero = document.getElementById("hero");
      const build = document.getElementById("how-i-build");
      const contact = document.getElementById("contact");

      const inView = (target: HTMLElement | null) => {
        if (!target) return false;
        const r = target.getBoundingClientRect();
        return (
          r.top < window.innerHeight * 0.78 &&
          r.bottom > window.innerHeight * 0.2
        );
      };

      const visible = inView(hero) || inView(build) || inView(contact);
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = visible ? "1" : "0";
      }
      if (visible !== lastInViewRef.current) {
        lastInViewRef.current = visible;
        setIsCanvasInView(visible);
      }
    };

    checkVisible();
    window.addEventListener("scroll", checkVisible, { passive: true });
    window.addEventListener("resize", checkVisible, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkVisible);
      window.removeEventListener("resize", checkVisible);
    };
  }, [canRender3D, isDesktop]);

  // Sync non-overlapping label positions and active-layer connector line ONLY while 3D canvas is visible
  useEffect(() => {
    if (!canRender3D || !isDesktop || !isCanvasInView || isHidden) return;

    const archRows = Array.from(
      document.querySelectorAll<HTMLElement>("[data-arch-layer]")
    ).sort((a, b) => Number(a.dataset.archLayer) - Number(b.dataset.archLayer));

    let rafId = 0;

    const syncOverlay = () => {
      const build = document.getElementById("how-i-build");
      let buildVisible = false;
      if (build) {
        const r = build.getBoundingClientRect();
        buildVisible =
          r.top < window.innerHeight * 0.78 &&
          r.bottom > window.innerHeight * 0.2;
      }

      const activeIdx = getActiveLayer();
      const proj = layerProjectionRef;

      if (proj.width > 0 && proj.height > 0) {
        let maxRightX = 0;
        for (let i = 0; i < proj.slabs.length; i++) {
          if (proj.slabs[i].rightX > maxRightX) {
            maxRightX = proj.slabs[i].rightX;
          }
        }

        const labelMaxW = 104;
        const labelX = Math.max(
          maxRightX + 24,
          Math.min(proj.width - labelMaxW - 8, proj.width * 0.6)
        );
        const clampedLabelX = Math.min(labelX, proj.width - labelMaxW - 4);

        const ys = proj.slabs.map((s) => s.rightY - 8);
        const minPitch = 24;
        for (let i = 1; i < ys.length; i++) {
          if (ys[i] < ys[i - 1] + minPitch) {
            ys[i] = ys[i - 1] + minPitch;
          }
        }
        const maxBottom = proj.height - 20;
        if (ys[ys.length - 1] > maxBottom) {
          ys[ys.length - 1] = maxBottom;
          for (let i = ys.length - 2; i >= 0; i--) {
            if (ys[i] > ys[i + 1] - minPitch) {
              ys[i] = ys[i + 1] - minPitch;
            }
          }
        }

        labelRefs.current.forEach((lbl, idx) => {
          if (!lbl) return;
          lbl.style.transform = `translate3d(${clampedLabelX.toFixed(1)}px, ${ys[idx].toFixed(1)}px, 0)`;
          lbl.style.opacity = "1";
          const isLit = activeIdx === idx && buildVisible;
          lbl.style.color = isLit ? "#2743E3" : "#5F6066";
          lbl.style.fontWeight = isLit ? "600" : "400";
        });
      }

      const pathEl = connectorPathRef.current;
      const startDotEl = connectorStartDotRef.current;
      const endDotEl = connectorEndDotRef.current;

      if (
        pathEl &&
        startDotEl &&
        endDotEl &&
        buildVisible &&
        activeIdx >= 0 &&
        activeIdx < archRows.length &&
        proj.width > 0 &&
        overlayGridRef.current &&
        canvasBoxRef.current
      ) {
        const row = archRows[activeIdx];
        const rowRect = row.getBoundingClientRect();
        const gridRect = overlayGridRef.current.getBoundingClientRect();
        const canvasRect = canvasBoxRef.current.getBoundingClientRect();
        const slabProj = proj.slabs[activeIdx];

        const x1 = rowRect.right - gridRect.left + 2;
        const y1 = Math.max(
          20,
          Math.min(
            gridRect.height - 20,
            rowRect.top + rowRect.height * 0.5 - gridRect.top
          )
        );
        const x2 = canvasRect.left - gridRect.left + slabProj.leftX - 8;
        const y2 = canvasRect.top - gridRect.top + slabProj.leftY;

        if (x2 > x1 + 8) {
          const midX = x1 + (x2 - x1) * 0.45;
          pathEl.setAttribute(
            "d",
            `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${midX.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`
          );
          pathEl.style.opacity = "0.8";
          startDotEl.setAttribute("cx", x1.toFixed(1));
          startDotEl.setAttribute("cy", y1.toFixed(1));
          startDotEl.style.opacity = "0.9";
          endDotEl.setAttribute("cx", x2.toFixed(1));
          endDotEl.setAttribute("cy", y2.toFixed(1));
          endDotEl.style.opacity = "0.9";
        } else {
          pathEl.style.opacity = "0";
          startDotEl.style.opacity = "0";
          endDotEl.style.opacity = "0";
        }
      } else if (pathEl && startDotEl && endDotEl) {
        pathEl.style.opacity = "0";
        startDotEl.style.opacity = "0";
        endDotEl.style.opacity = "0";
      }

      rafId = requestAnimationFrame(syncOverlay);
    };

    rafId = requestAnimationFrame(syncOverlay);
    return () => cancelAnimationFrame(rafId);
  }, [canRender3D, isDesktop, isCanvasInView, isHidden]);

  if (!canRender3D || !isDesktop) {
    return null;
  }

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="fixed inset-x-0 top-16 h-[calc(100vh-4rem)] z-10 pointer-events-none transition-opacity duration-200"
      style={{ opacity: 1 }}
    >
      <div
        ref={overlayGridRef}
        className="max-w-7xl mx-auto px-4 sm:px-8 h-full grid grid-cols-12 gap-12 xl:gap-16 relative"
      >
        {/* Thin architectural connector linking the active layer to its text row */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
          <path
            ref={connectorPathRef}
            fill="none"
            stroke="#2743E3"
            strokeWidth="1.25"
            style={{ opacity: 0, transition: "opacity 180ms ease" }}
          />
          <circle
            ref={connectorStartDotRef}
            r="2.75"
            fill="#2743E3"
            style={{ opacity: 0, transition: "opacity 180ms ease" }}
          />
          <circle
            ref={connectorEndDotRef}
            r="2.75"
            fill="#2743E3"
            style={{ opacity: 0, transition: "opacity 180ms ease" }}
          />
        </svg>

        <div
          ref={canvasBoxRef}
          className="col-span-5 col-start-8 h-full relative"
        >
          <Canvas
            shadows
            camera={{ position: [0, 0.26, 11.2], fov: 40, near: 0.1, far: 50 }}
            dpr={[1, 1.5]}
            frameloop={isHidden || !isCanvasInView ? "never" : "always"}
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
              position={[0, -2.05, 0]}
              opacity={0.22}
              scale={10}
              resolution={256}
              smooth={false}
              blur={2.4}
              far={5}
            />
          </Canvas>

          {/* Thin labels in real HTML aligned cleanly right of each slab */}
          <div className="absolute inset-0 pointer-events-none">
            {LABELS.map((label, idx) => (
              <div
                key={label.id}
                ref={(el) => {
                  labelRefs.current[idx] = el;
                }}
                className="absolute top-0 left-0 font-mono text-[11px] leading-4 tracking-wide whitespace-nowrap transition-colors duration-200"
                style={{ color: "#5F6066", opacity: 0 }}
              >
                {label.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
