"use client";

import React, { useState } from "react";
import { Code2 } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { experienceLogs } from "@/data/experience";

export function SceneLogs() {
  const [showDev, setShowDev] = useState(false);

  return (
    <section
      id="logs"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-24 max-w-6xl mx-auto border-t border-border-subtle"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
            04 / LOGS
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

      <div className="divide-y divide-border-subtle border-y border-border-subtle">
        {experienceLogs.map((entry) => (
          <div
            key={entry.id}
            className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
          >
            <div className="md:col-span-3 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              <div>{entry.period}</div>
              <div className="text-accent mt-1">{entry.type}</div>
            </div>

            <div className="md:col-span-9">
              <h3 className="font-display text-lg sm:text-xl font-bold uppercase text-ink-primary">
                {entry.role}
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted mt-0.5">
                {entry.organization}
              </p>
              <p className="mt-2 font-mono text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {entry.plainEnglish}
              </p>
              {showDev && (
                <p className="mt-2 font-mono text-[11px] text-ink-muted">
                  {entry.techSummary} ({entry.tags.join(" · ")})
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
