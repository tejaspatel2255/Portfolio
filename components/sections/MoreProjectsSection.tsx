"use client";

import React, { useState } from "react";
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
  const resumeProjects = otherProjects.filter((p) => p.inResume);
  const filtered = resumeProjects.filter((p) => matchesFilter(p, filter));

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
                  onClick={() => setFilter(f.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-sm border text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-accent text-accent-foreground border-accent"
                      : "bg-transparent text-ink-muted border-border-subtle hover:border-border-strong hover:text-ink-primary"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {filtered.map((proj) => (
            <div
              key={proj.id}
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
                    className="inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-accent hover:underline"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[44px] text-sm text-ink-muted hover:text-ink-primary"
                  >
                    <span>Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
