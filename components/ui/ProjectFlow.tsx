"use client";

import React, { useEffect, useRef, useState } from "react";
import type { ProjectWorldType } from "@/data/projects";
import { prefersReducedMotion } from "@/lib/motion";

interface FlowConfig {
  steps: string[];
  badge?: string;
}

const FLOW_CONFIGS: Record<ProjectWorldType, FlowConfig> = {
  erp: {
    steps: [
      "Sales, Purchasing, Inventory, Production, Quality, HR",
      "API",
      "PostgreSQL (59 tables)",
    ],
    badge: "13 modules",
  },
  screenguard: {
    steps: ["Observe", "Verify", "Decide", "Act"],
  },
  trading: {
    steps: ["Live quotes", "FastAPI", "Random Forest", "Buy / Hold / Sell"],
    badge: "Illustrative",
  },
  blazze: {
    steps: [
      "Visitor",
      "3D homepage",
      "24 products",
      "WhatsApp / email alert",
    ],
  },
};

const SCREENGUARD_OUTCOMES = ["ADVANCE", "WAIT", "WARN", "STOP"] as const;

export function ProjectFlow({ worldType }: { worldType: ProjectWorldType }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [outcomeIdx, setOutcomeIdx] = useState(0);

  const config = FLOW_CONFIGS[worldType];
  const stepCount = config.steps.length;

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return;

    let timer = 0;
    const tick = () => {
      if (document.visibilityState !== "visible") return;
      setActiveStep((prev) => {
        const next = (prev + 1) % stepCount;
        if (worldType === "screenguard" && next === stepCount - 1) {
          setOutcomeIdx((o) => (o + 1) % SCREENGUARD_OUTCOMES.length);
        }
        return next;
      });
    };

    const start = () => {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(tick, 950);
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
  }, [reduced, inView, stepCount, worldType]);

  return (
    <div
      ref={containerRef}
      className="mt-3 rounded-sm border border-border-subtle bg-surface/40 px-3.5 py-3"
      aria-label={`Architecture flow: ${config.steps.join(" to ")}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          How it works
        </span>
        <div className="flex items-center gap-2">
          {worldType === "screenguard" && (
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-sm bg-accent/10 text-accent font-medium">
              {SCREENGUARD_OUTCOMES[outcomeIdx]}
            </span>
          )}
          {config.badge && (
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-sm border border-border-subtle bg-background text-ink-secondary">
              {config.badge}
            </span>
          )}
        </div>
      </div>

      {/* Desktop horizontal flow */}
      <div className="hidden sm:flex items-center gap-1.5">
        {config.steps.map((step, idx) => {
          const isActive = !reduced && inView && activeStep === idx;
          return (
            <React.Fragment key={step}>
              <div
                className={`px-2.5 py-1.5 rounded-sm border text-[11px] font-mono leading-tight transition-[border-color,background-color,color] duration-300 motion-reduce:transition-none ${
                  isActive
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border-subtle bg-background text-ink-primary"
                }`}
              >
                {step}
              </div>
              {idx < stepCount - 1 && (
                <svg
                  width="24"
                  height="12"
                  viewBox="0 0 24 12"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="6"
                    x2="18"
                    y2="6"
                    stroke={isActive ? "#2743E3" : "rgba(17,17,19,0.22)"}
                    strokeWidth="1.5"
                    strokeDasharray="18"
                    strokeDashoffset={inView || reduced ? 0 : 18}
                    style={{
                      transition: "stroke-dashoffset 450ms ease-out, stroke 300ms ease-out",
                    }}
                  />
                  <polyline
                    points="14,2 19,6 14,10"
                    fill="none"
                    stroke={isActive ? "#2743E3" : "rgba(17,17,19,0.3)"}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Mobile vertical flow */}
      <div className="flex sm:hidden flex-col gap-1.5">
        {config.steps.map((step, idx) => {
          const isActive = !reduced && inView && activeStep === idx;
          return (
            <React.Fragment key={step}>
              <div
                className={`px-2.5 py-1.5 rounded-sm border text-[11px] font-mono leading-snug transition-[border-color,background-color,color] duration-300 motion-reduce:transition-none ${
                  isActive
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border-subtle bg-background text-ink-primary"
                }`}
              >
                {step}
              </div>
              {idx < stepCount - 1 && (
                <div className="pl-3" aria-hidden="true">
                  <svg width="12" height="14" viewBox="0 0 12 14">
                    <line
                      x1="6"
                      y1="0"
                      x2="6"
                      y2="10"
                      stroke={isActive ? "#2743E3" : "rgba(17,17,19,0.22)"}
                      strokeWidth="1.5"
                      strokeDasharray="10"
                      strokeDashoffset={inView || reduced ? 0 : 10}
                      style={{
                        transition: "stroke-dashoffset 450ms ease-out, stroke 300ms ease-out",
                      }}
                    />
                    <polyline
                      points="2,7 6,11 10,7"
                      fill="none"
                      stroke={isActive ? "#2743E3" : "rgba(17,17,19,0.3)"}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
