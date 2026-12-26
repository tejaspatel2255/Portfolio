"use client";

import React, { useEffect, useState } from "react";

const SCENES = [
  { id: "request", label: "REQUEST", trace: "TRACE // REQ_INIT" },
  { id: "flagships", label: "FLAGSHIPS", trace: "TRACE // EXEC_CORE" },
  { id: "network", label: "NETWORK", trace: "TRACE // MESH_GRAPH" },
  { id: "logs", label: "LOGS", trace: "TRACE // SYS_LOGS" },
  { id: "stack", label: "STACK", trace: "TRACE // STACK_LAYERS" },
  { id: "developer", label: "DEVELOPER", trace: "TRACE // ARCHITECT" },
  { id: "response", label: "RESPONSE", trace: "TRACE // RES_200_OK" },
];

export function SideHud() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;
      setProgress(ratio);

      const viewportMid = window.innerHeight * 0.4;
      let current = 0;
      SCENES.forEach((scene, idx) => {
        const el = document.getElementById(scene.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          current = idx;
        }
      });
      setActiveIndex(current);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const currentScene = SCENES[activeIndex] ?? SCENES[0];

  return (
    <aside
      aria-label="Scene progress"
      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col items-end gap-3 pointer-events-none select-none"
    >
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted text-right">
        <div className="text-accent font-semibold">
          {activeIndex + 1} / {SCENES.length}
        </div>
        <div className="mt-0.5 text-ink-primary">{currentScene.label}</div>
        <div className="mt-0.5 text-[9px] text-ink-muted">
          {currentScene.trace}
        </div>
      </div>

      <div className="relative w-px h-36 bg-border-subtle overflow-hidden">
        <div
          className="w-full bg-accent origin-top"
          style={{
            height: "100%",
            transform: `scaleY(${Math.max(0.06, progress)})`,
          }}
        />
      </div>

      <div className="flex flex-col items-end gap-1.5 pointer-events-auto">
        {SCENES.map((scene, idx) => {
          const isActive = idx === activeIndex;
          return (
            <a
              key={scene.id}
              href={`#${scene.id}`}
              aria-label={`Jump to ${scene.label}`}
              className={`block transition-all ${
                isActive
                  ? "w-4 h-0.5 bg-accent"
                  : "w-2 h-px bg-border-strong hover:bg-ink-primary"
              }`}
            />
          );
        })}
      </div>
    </aside>
  );
}
