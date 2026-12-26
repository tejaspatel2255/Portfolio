"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2 } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { experienceLogs } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

export function SceneLogs() {
  const [showDev, setShowDev] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-log-entry]");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.15, y: 18 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              end: "top 58%",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="logs"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-24 max-w-6xl mx-auto border-t border-border-subtle"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
            04 / LOGS // NEWEST FIRST
          </p>
          <Heading tag="h2" size="h1" className="text-ink-primary">
            SYSTEM HISTORY
          </Heading>
        </div>

        <button
          type="button"
          onClick={() => setShowDev((v) => !v)}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-accent transition-colors cursor-pointer"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>{showDev ? "Hide technical details" : "For developers"}</span>
        </button>
      </div>

      <div className="border-l border-border-strong pl-5 sm:pl-8 space-y-8">
        {experienceLogs.map((entry, idx) => (
          <article
            key={entry.id}
            data-log-entry
            className="relative pb-6 border-b border-border-subtle last:border-b-0"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[25px] sm:-left-[37px] top-1.5 w-2 h-2 bg-accent"
            />
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted flex flex-wrap items-center gap-3">
              <span className="text-accent">
                [{String(experienceLogs.length - idx).padStart(2, "0")}]{" "}
                {entry.type}
              </span>
              <span>{entry.period}</span>
            </div>

            <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold uppercase text-ink-primary">
              {entry.role}
            </h3>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted mt-0.5">
              {entry.organization}
            </p>
            <p className="mt-2.5 font-mono text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-3xl">
              {entry.plainEnglish}
            </p>
            {showDev && (
              <p className="mt-2 font-mono text-[11px] text-ink-muted max-w-3xl">
                {entry.techSummary} ({entry.tags.join(" · ")})
              </p>
            )}
          </article>
        ))}
      </div>

      <div className="mt-10 pt-4 border-t border-border-subtle">
        <a
          href="#stack"
          className="font-mono text-xs uppercase tracking-[0.18em] text-accent hover:opacity-80 transition-opacity"
        >
          Next: System Stack →
        </a>
      </div>
    </section>
  );
}
