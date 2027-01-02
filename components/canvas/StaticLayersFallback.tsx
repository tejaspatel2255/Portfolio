"use client";

import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const LAYERS = [
  { id: "interface", label: "Interface", fill: "#EFECE4", text: "#111113" },
  { id: "api", label: "API", fill: "#E2DFD6", text: "#111113" },
  { id: "ai", label: "AI", fill: "#D6D3C9", text: "#111113" },
  { id: "database", label: "Database", fill: "#1E1F24", text: "#FFFFFF" },
] as const;

export function StaticLayersFallback({
  separated = false,
  activeLayer = -1,
}: {
  separated?: boolean;
  activeLayer?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loopIdx, setLoopIdx] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !isVisible || activeLayer >= 0) return;

    let timer = 0;
    const tick = () => {
      if (document.visibilityState === "visible") {
        setLoopIdx((prev) => (prev + 1) % 4);
      }
    };

    const start = () => {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(tick, 1000);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (timer) window.clearInterval(timer);
        timer = 0;
      } else {
        start();
      }
    };

    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      if (timer) window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, isVisible, activeLayer]);

  const highlighted = activeLayer >= 0 ? activeLayer : reduced ? -1 : loopIdx;
  const signalY = highlighted >= 0 ? 44 + highlighted * 68 : 44;

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-sm ${
        separated ? "aspect-square" : "aspect-[640/660]"
      } rounded-sm overflow-hidden bg-background flex items-center justify-center`}
    >
      <svg
        viewBox="0 0 320 300"
        className="w-full h-full max-h-[320px]"
        role="img"
        aria-label="Four software architecture layers: Interface, API, AI, and Database"
      >
        {/* Vertical signal rail */}
        <line
          x1="44"
          y1="44"
          x2="44"
          y2="248"
          stroke="rgba(17, 17, 19, 0.18)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Travelling signal dot */}
        {!reduced && (
          <g
            style={{
              transform: `translateY(${signalY - 44}px)`,
              transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx="44" cy="44" r="9" fill="#2743E3" opacity="0.2" />
            <circle cx="44" cy="44" r="4.5" fill="#2743E3" />
          </g>
        )}

        {/* Four labelled layers */}
        {LAYERS.map((layer, idx) => {
          const y = 24 + idx * 68;
          const isActive = highlighted === idx;
          return (
            <g
              key={layer.id}
              style={{
                transform: isActive ? "translateX(4px)" : "translateX(0px)",
                transition: "transform 300ms ease-out",
              }}
            >
              <rect
                x="72"
                y={y}
                width="216"
                height="44"
                rx="3"
                fill={isActive ? "#2743E3" : layer.fill}
                stroke={isActive ? "#2743E3" : "rgba(17, 17, 19, 0.25)"}
                strokeWidth="1.25"
                style={{ transition: "fill 300ms ease-out, stroke 300ms ease-out" }}
              />
              <text
                x="92"
                y={y + 27}
                fill={isActive ? "#FFFFFF" : layer.text}
                fontSize="14"
                fontWeight="600"
                fontFamily="var(--font-sans), system-ui, sans-serif"
              >
                {layer.label}
              </text>
              <text
                x="268"
                y={y + 26}
                textAnchor="end"
                fill={isActive ? "rgba(255,255,255,0.85)" : "#5F6066"}
                fontSize="11"
                fontFamily="var(--font-mono), monospace"
              >
                0{idx + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
