"use client";

import React, { useState } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { useAudience } from "@/components/ui/AudienceContext";
import { flagshipProjects } from "@/data/projects";

export function SceneFlagships() {
  const { mode } = useAudience();
  const [devOpen, setDevOpen] = useState<Record<string, boolean>>({});

  const toggleDev = (id: string) => {
    setDevOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const ordered =
    mode === "client"
      ? [...flagshipProjects].sort(
          (a, b) => Number(!!b.isClientWork) - Number(!!a.isClientWork)
        )
      : flagshipProjects;

  return (
    <section id="flagships" className="relative border-t border-border-subtle">
      {ordered.map((project, index) => {
        const isDev = !!devOpen[project.id];
        const displayNum = String(index + 1).padStart(2, "0");

        return (
          <div
            key={project.id}
            className="min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-24 max-w-6xl mx-auto border-b border-border-subtle last:border-b-0"
          >
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                  02 / FLAGSHIP {displayNum}
                </p>
                {project.clientLabel && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] border border-accent/40 px-2 py-0.5 text-accent">
                    {project.clientLabel}
                  </span>
                )}
              </div>

              <Heading tag="h2" size="h1" className="text-ink-primary">
                {project.name}
              </Heading>

              <p className="mt-5 font-mono text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
                {project.plainEnglish}
              </p>

              {project.highlights.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-accent">
                  {project.highlights.map((h) => (
                    <span key={h}>— {h}</span>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => toggleDev(project.id)}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-accent transition-colors cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{isDev ? "Hide technical details" : "For developers"}</span>
                </button>

                {isDev && (
                  <div className="mt-3 border-l-2 border-accent pl-4 py-1 max-w-2xl">
                    <p className="font-mono text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {project.techSummary}
                    </p>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      {project.tags.join(" · ")}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {project.demoUrl && (
                  <Button
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                  >
                    <span>Try live demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                )}
                {project.githubUrl && (
                  <Button
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="md"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
