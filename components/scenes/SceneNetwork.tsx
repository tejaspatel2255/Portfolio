"use client";

import React, { useState } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { otherProjects } from "@/data/projects";

export function SceneNetwork() {
  const [showDev, setShowDev] = useState(false);

  return (
    <section
      id="network"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-24 max-w-6xl mx-auto border-t border-border-subtle"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
            03 / NETWORK
          </p>
          <Heading tag="h2" size="h1" className="text-ink-primary">
            OTHER PROJECTS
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

      <div className="divide-y divide-border-subtle border-y border-border-subtle">
        {otherProjects.map((proj) => (
          <div
            key={proj.id}
            className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-lg sm:text-xl font-bold uppercase text-ink-primary">
                  {proj.name}
                </h3>
                {proj.status === "In Progress" && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] border border-accent/50 px-2 py-0.5 text-accent">
                    In Progress
                  </span>
                )}
                {proj.category === "volunteer" && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] border border-border-strong px-2 py-0.5 text-ink-muted">
                    Volunteer Community
                  </span>
                )}
                {proj.collaborator && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Team: {proj.collaborator}
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-xs sm:text-sm text-ink-secondary">
                {proj.plainEnglish}
              </p>
              {showDev && (
                <p className="mt-2 font-mono text-[11px] text-ink-muted">
                  {proj.techSummary} ({proj.tags.join(" · ")})
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 shrink-0">
              {proj.demoUrl && (
                <a
                  href={proj.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-accent hover:opacity-80"
                >
                  <span>Try</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {proj.githubUrl && (
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-ink-primary"
                >
                  <span>Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
