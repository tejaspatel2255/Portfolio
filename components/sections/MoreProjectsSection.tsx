"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { otherProjects, type NetworkProject } from "@/data/projects";
import {
  EASE,
  loadGsap,
  loadGsapWithScrollTrigger,
  prefersReducedMotion,
} from "@/lib/motion";

type FilterKey = "all" | "fullstack" | "ai" | "mobile";

const FILTERS: { id: FilterKey; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI & ML" },
  { id: "mobile", label: "Mobile & Volunteer" },
];

function matchesFilter(proj: NetworkProject, filter: FilterKey): boolean {
  if (filter === "all") return true;
  const tagStr = proj.tags.join(" ").toLowerCase();
  if (filter === "mobile") {
    return proj.category === "volunteer" || tagStr.includes("flutter");
  }
  if (filter === "ai") {
    return (
      tagStr.includes("groq") ||
      tagStr.includes("gemini") ||
      tagStr.includes("whisper") ||
      tagStr.includes("fastapi") ||
      proj.id.includes("ai") ||
      proj.id.includes("bitcoin")
    );
  }
  return (
    tagStr.includes("react") ||
    tagStr.includes("next.js") ||
    tagStr.includes("node.js") ||
    tagStr.includes("supabase")
  );
}

export function MoreProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const listRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);
  const transitionIdRef = useRef(0);

  const resumeProjects = otherProjects.filter((p) => p.inResume);
  const filtered = resumeProjects.filter((p) => matchesFilter(p, filter));

  const handleFilterChange = async (nextFilter: FilterKey) => {
    if (nextFilter === filter) return;
    hasInteractedRef.current = true;
    transitionIdRef.current += 1;
    const myId = transitionIdRef.current;

    if (prefersReducedMotion() || !listRef.current) {
      setFilter(nextFilter);
      return;
    }

    const gsap = await loadGsap();
    if (transitionIdRef.current !== myId || !listRef.current) return;

    const rows = listRef.current.querySelectorAll<HTMLElement>("[data-filter-row]");
    gsap.killTweensOf(rows);

    if (rows.length === 0) {
      setFilter(nextFilter);
      return;
    }

    gsap.to(rows, {
      opacity: 0,
      y: -6,
      duration: 0.14,
      ease: EASE.transition,
      overwrite: true,
      onComplete: () => {
        if (transitionIdRef.current !== myId) return;
        setFilter(nextFilter);
      },
    });
  };

  useEffect(() => {
    if (!hasInteractedRef.current || !listRef.current) return;

    if (prefersReducedMotion()) {
      return;
    }

    let cancelled = false;
    loadGsapWithScrollTrigger().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !listRef.current) return;
      const rows = listRef.current.querySelectorAll<HTMLElement>("[data-filter-row]");
      if (rows.length === 0) {
        ScrollTrigger.refresh();
        return;
      }

      gsap.killTweensOf(rows);
      gsap.fromTo(
        rows,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.03,
          ease: EASE.enter,
          clearProps: "transform,opacity",
          overwrite: true,
          onComplete: () => {
            if (!cancelled) ScrollTrigger.refresh();
          },
        }
      );
    });

    return () => {
      cancelled = true;
    };
  }, [filter]);

  return (
    <section
      id="more-projects"
      className="py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs tracking-wide text-accent mb-3">
              04 · More projects
            </p>
            <div data-heading-wipe>
              <Heading tag="h2" size="h1" className="text-ink-primary">
                Additional builds and experiments.
              </Heading>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(f.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-sm border text-xs font-medium transition-[transform,background-color,border-color,color] duration-200 ease-out hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none cursor-pointer ${
                    active
                      ? "bg-accent text-accent-foreground border-accent hover:bg-[#1E36C7] focus-visible:bg-[#1E36C7]"
                      : "bg-transparent text-ink-muted border-border-subtle hover:border-border-strong hover:text-ink-primary hover:bg-surface/40 focus-visible:border-border-strong focus-visible:text-ink-primary focus-visible:bg-surface/40"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={listRef}
          aria-live="polite"
          className="min-h-[340px] divide-y divide-border-subtle border-y border-border-subtle"
        >
          {filtered.map((proj) => (
            <div
              key={`${filter}-${proj.id}`}
              data-filter-row
              className="group/row py-5 px-2 -mx-2 rounded-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors duration-200 hover:bg-surface/40 motion-reduce:transition-none"
            >
              <div className="md:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-ink-primary transition-transform duration-200 ease-out group-hover/row:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/row:translate-x-0">
                    {proj.name}
                  </h3>
                  {proj.status === "In Progress" && (
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-accent/10 text-accent">
                      In Progress
                    </span>
                  )}
                  {proj.category === "volunteer" && (
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-surface text-ink-muted border border-border-subtle">
                      Volunteer
                    </span>
                  )}
                  {proj.collaborator && (
                    <span className="font-mono text-[11px] text-ink-muted">
                      Team: {proj.collaborator}
                    </span>
                  )}
                </div>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  {proj.tags.join(" · ")}
                </p>
              </div>

              <p className="md:col-span-6 text-sm text-ink-secondary">
                {proj.plainEnglish}
              </p>

              <div className="md:col-span-2 flex flex-wrap md:justify-end gap-3">
                {proj.demoUrl && (
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 min-h-[44px] px-2 rounded-sm text-sm font-medium text-accent transition-[transform,color,background-color] duration-200 hover:underline hover:bg-accent/5 focus-visible:underline focus-visible:bg-accent/5 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <span>{proj.demoLabel ?? "Live"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
                  </a>
                )}
                {proj.secondaryDemoUrl && (
                  <a
                    href={proj.secondaryDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 min-h-[44px] px-2 rounded-sm text-sm font-medium text-accent transition-[transform,color,background-color] duration-200 hover:underline hover:bg-accent/5 focus-visible:underline focus-visible:bg-accent/5 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <span>{proj.secondaryDemoLabel ?? "Live 2"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
                  </a>
                )}
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 min-h-[44px] px-2 rounded-sm text-sm text-ink-muted transition-[transform,color,background-color] duration-200 hover:text-ink-primary hover:bg-surface/60 focus-visible:text-ink-primary focus-visible:bg-surface/60 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <span>Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
                  </a>
                )}
                {!proj.demoUrl && !proj.githubUrl && (
                  <span className="font-mono text-xs text-ink-muted inline-flex items-center min-h-[44px] px-1">
                    {proj.status === "In Progress" ? "In development" : "Resume summary"}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
