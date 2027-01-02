"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { experienceLogs } from "@/data/experience";
import { prefersReducedMotion } from "@/lib/motion";

interface Milestone {
  id: string;
  dateLabel: string;
  title: string;
  subtitle: string;
}

export function DegreeJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  const milestones = useMemo<Milestone[]>(() => {
    const workRoles = experienceLogs
      .filter((entry) => entry.type === "work" && entry.startDate)
      .sort((a, b) => (a.startDate ?? "").localeCompare(b.startDate ?? ""))
      .map((entry) => ({
        id: entry.id,
        dateLabel: entry.period.split("–")[0].trim(),
        title: entry.role.replace(/\s*\(.*?\)\s*/g, "").trim(),
        subtitle: entry.organization.split(",")[0].trim(),
      }));

    return [
      {
        id: "btech-start",
        dateLabel: "2023",
        title: "B.Tech CSE Start",
        subtitle: "CHARUSAT",
      },
      ...workRoles,
      {
        id: "btech-grad",
        dateLabel: "2027 (Expected)",
        title: "Graduation",
        subtitle: "CGPA 8.97",
      },
    ];
  }, []);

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
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const active = inView || reduced;

  return (
    <div
      ref={containerRef}
      className="mb-14 rounded-sm border border-border-subtle bg-surface/35 p-4 sm:p-6"
      aria-label="Degree and work journey from 2023 B.Tech start to 2027 expected graduation"
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
          Degree &amp; Work Journey
        </span>
        <span className="font-mono text-[11px] text-ink-muted">
          2023 – 2027
        </span>
      </div>

      {/* Desktop horizontal path */}
      <div className="hidden lg:block relative pt-2">
        <div
          aria-hidden="true"
          className="absolute left-4 right-4 top-[13px] h-[2px] bg-border-subtle"
        />
        <div
          aria-hidden="true"
          className="absolute left-4 right-4 top-[13px] h-[2px] bg-accent origin-left transition-transform duration-1000 ease-out motion-reduce:transition-none"
          style={{ transform: active ? "scaleX(1)" : "scaleX(0)" }}
        />

        <div className="grid grid-cols-7 gap-3 relative">
          {milestones.map((m, idx) => (
            <div key={m.id} className="flex flex-col items-start">
              <span
                aria-hidden="true"
                className={`w-3 h-3 rounded-full border-2 transition-colors duration-300 motion-reduce:transition-none ${
                  active
                    ? "border-accent bg-accent"
                    : "border-border-strong bg-background"
                }`}
                style={{
                  transitionDelay: reduced ? "0ms" : `${idx * 110}ms`,
                }}
              />
              <span className="mt-2.5 font-mono text-[10px] text-accent">
                {m.dateLabel}
              </span>
              <span className="mt-0.5 text-xs font-semibold text-ink-primary leading-snug">
                {m.title}
              </span>
              <span className="mt-0.5 text-[11px] text-ink-muted leading-tight">
                {m.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile / tablet vertical path */}
      <div className="lg:hidden relative pl-6">
        <div
          aria-hidden="true"
          className="absolute left-[5px] top-1.5 bottom-1.5 w-[2px] bg-border-subtle"
        />
        <div
          aria-hidden="true"
          className="absolute left-[5px] top-1.5 bottom-1.5 w-[2px] bg-accent origin-top transition-transform duration-1000 ease-out motion-reduce:transition-none"
          style={{ transform: active ? "scaleY(1)" : "scaleY(0)" }}
        />

        <div className="space-y-4">
          {milestones.map((m, idx) => (
            <div key={m.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-1 w-3 h-3 rounded-full border-2 transition-colors duration-300 motion-reduce:transition-none ${
                  active
                    ? "border-accent bg-accent"
                    : "border-border-strong bg-background"
                }`}
                style={{
                  transitionDelay: reduced ? "0ms" : `${idx * 90}ms`,
                }}
              />
              <div className="font-mono text-[10px] text-accent">
                {m.dateLabel}
              </div>
              <div className="text-xs font-semibold text-ink-primary">
                {m.title}
              </div>
              <div className="text-[11px] text-ink-muted">{m.subtitle}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
