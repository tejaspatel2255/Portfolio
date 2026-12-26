"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { scrollProgressRef } from "@/lib/scrollProgress";

function subscribe() {
  return () => {};
}

function getIsDebug(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has("debug");
}

export function DebugHud() {
  const isDebug = useSyncExternalStore(subscribe, getIsDebug, () => false);
  const fpsRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isDebug) return;

    let rafId = 0;
    let frames = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      frames++;
      const elapsed = now - lastTime;

      if (elapsed >= 250) {
        const fps = Math.round((frames * 1000) / elapsed);
        if (fpsRef.current) fpsRef.current.textContent = `${fps}`;
        frames = 0;
        lastTime = now;
      }

      if (progressRef.current) {
        progressRef.current.textContent = scrollProgressRef.current.toFixed(4);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isDebug]);

  if (!isDebug) return null;

  return (
    <div
      aria-live="off"
      className="fixed bottom-4 right-4 z-50 border border-accent/60 bg-black/90 px-3 py-2 font-mono text-[11px] text-ink-primary pointer-events-none select-none"
    >
      <div>
        FPS: <span ref={fpsRef} className="text-accent font-semibold">--</span>
      </div>
      <div>
        PROGRESS:{" "}
        <span ref={progressRef} className="text-accent font-semibold">
          0.0000
        </span>
      </div>
    </div>
  );
}
