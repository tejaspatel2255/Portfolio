"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { otherProjects, type NetworkProject } from "@/data/projects";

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

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !listRef.current) {
      setFilter(nextFilter);
      return;
    }

    const { default: gsap } = await import("gsap");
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
      ease: "power2.in",
      overwrite: true,
      onComplete: () => {
        if (transitionIdRef.current !== myId) return;
        setFilter(nextFilter);
      },
    });
  };

  useEffect(() => {
    if (!hasInteractedRef.current || !listRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let cancelled = false;
    import("gsap").then(({ default: gsap }) => {
      if (cancelled || !listRef.current) return;
      const rows = listRef.current.querySelectorAll<HTMLElement>("[data-filter-row]");
      if (rows.length === 0) return;

      gsap.killTweensOf(rows);
      gsap.fromTo(
        rows,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity",
          overwrite: true,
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
                  className={`min-h-[44px] px-4 py-2 rounded-sm border text-xs font-medium transition-[transform,background-color,border-color,color] duration-150 ease-out hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none cursor-pointer ${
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
          className="divide-y divide-border-subtle border-y border-border-subtle"
        >
          {filtered.map((proj) => (
            <div
              key={proj.id}
              data-filter-row
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-ink-primary">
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

              <div className="md:col-span-2 flex md:justify-end gap-4">
                {proj.demoUrl && (
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 min-h-[44px] px-1 text-sm font-medium text-accent transition-[transform,color] duration-150 hover:underline focus-visible:underline hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
                  </a>
                )}
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 min-h-[44px] px-1 text-sm text-ink-muted transition-[transform,color] duration-150 hover:text-ink-primary focus-visible:text-ink-primary hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
                  >
                    <span>Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-focus-visible/link:translate-x-0.5 group-focus-visible/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
                  </a>
                )}
                {!proj.demoUrl && !proj.githubUrl && (
                  <span className="font-mono text-xs text-ink-muted">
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
