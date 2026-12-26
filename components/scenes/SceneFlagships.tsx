"use client";

import React, { useState } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { flagshipProjects } from "@/data/site";

export function SceneFlagships() {
  const [devOpen, setDevOpen] = useState<Record<string, boolean>>({});

  const toggleDev = (id: string) => {
    setDevOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="flagships" className="relative">
      {flagshipProjects.map((project) => {
        const isDev = !!devOpen[project.id];
        return (
          <div
            key={project.id}
            className="min-h-screen flex flex-col justify-center px-4 sm:px-8 py-20 max-w-6xl mx-auto"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
                02 / FLAGSHIP {project.num}
              </p>

              <Heading tag="h2" size="h1" className="text-ink-primary">
                {project.name}
              </Heading>

              <p className="mt-5 font-mono text-sm sm:text-base text-ink-secondary leading-relaxed">
                {project.plainEnglish}
              </p>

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
                  <div className="mt-3 border-l-2 border-accent pl-4 py-1">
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
