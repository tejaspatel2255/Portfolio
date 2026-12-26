"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { useAudience } from "@/components/ui/AudienceContext";
import { flagshipProjects } from "@/data/projects";
import { ErpDemo } from "@/components/demos/ErpDemo";
import { ScreenGuardDemo } from "@/components/demos/ScreenGuardDemo";
import { PaperTradingDemo } from "@/components/demos/PaperTradingDemo";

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
            data-flagship-id={project.id}
            className="relative min-h-screen md:min-h-[150vh] border-b border-border-subtle last:border-b-0"
          >
            <div className="md:sticky md:top-0 min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-20 max-w-6xl mx-auto">
              <div className="max-w-xl">
                <div className="flex flex-wrap items-center gap-3 mb-3">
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

                <p className="mt-4 font-mono text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {project.plainEnglish}
                </p>

                {project.highlights.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-accent">
                    {project.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                )}

                {project.illustrativeNote && (
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    {project.illustrativeNote}
                  </p>
                )}

                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Stack: {project.tags.join(" · ")}
                </p>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => toggleDev(project.id)}
                    className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-accent transition-colors cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>
                      {isDev ? "Hide architecture notes" : "For developers"}
                    </span>
                  </button>

                  {isDev && (
                    <div className="mt-3 border-l-2 border-accent pl-4 py-1 bg-black/80">
                      <p className="font-mono text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {project.techSummary}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  {project.demoUrl && (
                    <Button
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <span>Live</span>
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
                      <span>Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </div>

                {project.id === "erp-nexus" && <ErpDemo />}
                {project.id === "screenguard" && <ScreenGuardDemo />}
                {project.id === "paper-trading" && <PaperTradingDemo />}

                {project.screenshotUrl && (
                  <div className="mt-6 lg:hidden relative w-full max-w-md aspect-[16/10] border border-border-strong overflow-hidden bg-black">
                    <Image
                      src={project.screenshotUrl}
                      alt={`${project.name} live screenshot`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 448px"
                      className="object-cover"
                    />
                  </div>
                )}

                {index === ordered.length - 1 && (
                  <div className="mt-8 pt-4 border-t border-border-subtle">
                    <a
                      href="#network"
                      className="font-mono text-xs uppercase tracking-[0.18em] text-accent hover:opacity-80 transition-opacity"
                    >
                      Next: Connected Network →
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
