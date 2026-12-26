"use client";

import React, { useState } from "react";
import { ArrowUpRight, Code2, List, Share2 } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { otherProjects, type NetworkProject } from "@/data/projects";
import { CrisisSwarmDemo } from "@/components/demos/CrisisSwarmDemo";

const CRISISSWARM_AGENTS = [
  "Commander",
  "Triage",
  "Resource",
  "Routing",
  "Comms",
  "Reporter",
];

const SHORT_LABELS: Record<string, string> = {
  "mtin-health-survey": "MTIN Survey",
  "pos-saas": "SaaS POS",
  "explainable-ai-loan": "XAI Loan",
  "bitcoin-prediction": "BTC Predict",
  "market-analysis": "Market AI",
  "family-registry": "Family Registry",
};

// Normalized node coordinates (percentage 0..100) for connected topology
const NODE_COORDS: Record<string, { x: number; y: number }> = {
  "mtin-health-survey": { x: 16, y: 20 },
  "pos-saas": { x: 42, y: 16 },
  crisisswarm: { x: 68, y: 34 },
  "vibenote-ai": { x: 86, y: 18 },
  financeflow: { x: 20, y: 50 },
  healthcompanion: { x: 46, y: 48 },
  "family-registry": { x: 16, y: 80 },
  "codelens-ai": { x: 38, y: 78 },
  "market-analysis": { x: 60, y: 72 },
  "bitcoin-prediction": { x: 82, y: 62 },
  "explainable-ai-loan": { x: 84, y: 86 },
  ecolearn: { x: 54, y: 90 },
};

const NODE_EDGES: [string, string][] = [
  ["mtin-health-survey", "pos-saas"],
  ["pos-saas", "crisisswarm"],
  ["crisisswarm", "vibenote-ai"],
  ["mtin-health-survey", "financeflow"],
  ["financeflow", "healthcompanion"],
  ["healthcompanion", "crisisswarm"],
  ["financeflow", "family-registry"],
  ["family-registry", "codelens-ai"],
  ["codelens-ai", "market-analysis"],
  ["market-analysis", "crisisswarm"],
  ["market-analysis", "bitcoin-prediction"],
  ["bitcoin-prediction", "explainable-ai-loan"],
  ["codelens-ai", "ecolearn"],
];

export function SceneNetwork() {
  const [view, setView] = useState<"nodes" | "list">("nodes");
  const [activeId, setActiveId] = useState<string>(otherProjects[0].id);
  const [showDev, setShowDev] = useState(false);

  const selected: NetworkProject =
    otherProjects.find((p) => p.id === activeId) ?? otherProjects[0];

  const crisisSplitActive = activeId === "crisisswarm";

  return (
    <section
      id="network"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-24 max-w-6xl mx-auto border-t border-border-subtle"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
            03 / NETWORK
          </p>
          <Heading tag="h2" size="h1" className="text-ink-primary">
            OTHER PROJECTS
          </Heading>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Network view mode"
            className="flex items-center border border-border-subtle bg-black p-0.5"
          >
            <button
              type="button"
              onClick={() => setView("nodes")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                view === "nodes"
                  ? "bg-accent text-accent-foreground font-semibold"
                  : "text-ink-muted hover:text-ink-primary"
              }`}
            >
              <Share2 className="w-3 h-3" />
              <span>Nodes</span>
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                view === "list"
                  ? "bg-accent text-accent-foreground font-semibold"
                  : "text-ink-muted hover:text-ink-primary"
              }`}
            >
              <List className="w-3 h-3" />
              <span>Plain list</span>
            </button>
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
      </div>

      {view === "nodes" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Mobile (<640px) non-overlapping interactive connected node selector */}
          <div className="sm:hidden border border-border-subtle bg-black/85 p-3 flex flex-wrap gap-2">
            {otherProjects.map((proj) => {
              const isSelected = proj.id === activeId;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveId(proj.id)}
                  onFocus={() => setActiveId(proj.id)}
                  className={`px-3 py-2 min-h-[44px] border font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    isSelected
                      ? "border-accent bg-accent text-accent-foreground font-semibold"
                      : "border-border-strong bg-black text-ink-secondary hover:border-accent"
                  }`}
                >
                  {SHORT_LABELS[proj.id] ?? proj.name}
                  {proj.status === "In Progress" && " *"}
                </button>
              );
            })}
          </div>

          {/* Interactive Connected Node Map (sm+) */}
          <div className="hidden sm:block lg:col-span-8 relative h-[440px] sm:h-[460px] border border-border-subtle bg-black/85 overflow-hidden">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              {NODE_EDGES.map(([from, to]) => {
                const a = NODE_COORDS[from];
                const b = NODE_COORDS[to];
                if (!a || !b) return null;
                const lit = from === activeId || to === activeId;
                return (
                  <line
                    key={`${from}-${to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={lit ? "#3DF5C5" : "#8A8F98"}
                    strokeOpacity={lit ? 0.8 : 0.25}
                    strokeWidth={lit ? 0.45 : 0.25}
                  />
                );
              })}

              {/* CrisisSwarm 6-agent split lines when hovered/focused/tapped */}
              {crisisSplitActive &&
                CRISISSWARM_AGENTS.map((agent, i) => {
                  const base = NODE_COORDS.crisisswarm;
                  const angle = (i / CRISISSWARM_AGENTS.length) * Math.PI * 2;
                  const tx = base.x + Math.cos(angle) * 14;
                  const ty = base.y + Math.sin(angle) * 16;
                  return (
                    <line
                      key={agent}
                      x1={base.x}
                      y1={base.y}
                      x2={tx}
                      y2={ty}
                      stroke="#3DF5C5"
                      strokeOpacity={0.75}
                      strokeWidth={0.35}
                      strokeDasharray="1 1"
                    />
                  );
                })}
            </svg>

            {otherProjects.map((proj) => {
              const coord = NODE_COORDS[proj.id] ?? { x: 50, y: 50 };
              const isSelected = proj.id === activeId;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onMouseEnter={() => setActiveId(proj.id)}
                  onFocus={() => setActiveId(proj.id)}
                  onClick={() => setActiveId(proj.id)}
                  style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 border font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "border-accent bg-accent text-accent-foreground font-semibold z-20"
                      : "border-border-strong bg-black text-ink-secondary hover:border-accent hover:text-accent z-10"
                  }`}
                >
                  {SHORT_LABELS[proj.id] ?? proj.name}
                  {proj.status === "In Progress" && " *"}
                </button>
              );
            })}

            {/* CrisisSwarm 6-agent satellite nodes */}
            {crisisSplitActive &&
              CRISISSWARM_AGENTS.map((agent, i) => {
                const base = NODE_COORDS.crisisswarm;
                const angle = (i / CRISISSWARM_AGENTS.length) * Math.PI * 2;
                const tx = base.x + Math.cos(angle) * 14;
                const ty = base.y + Math.sin(angle) * 16;
                return (
                  <span
                    key={agent}
                    style={{ left: `${tx}%`, top: `${ty}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 px-1.5 py-0.5 border border-accent/70 bg-black font-mono text-[9px] uppercase tracking-[0.12em] text-accent pointer-events-none z-20"
                  >
                    {agent}
                  </span>
                );
              })}
          </div>

          {/* Selected Node Detail Panel */}
          <div className="lg:col-span-4 border border-border-subtle bg-black/90 p-5 sm:p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent mb-2">
              NODE DETAILS
            </div>
            <h3 className="font-display text-xl font-bold uppercase text-ink-primary">
              {selected.name}
            </h3>

            <div className="mt-2 flex flex-wrap gap-2">
              {selected.status === "In Progress" && (
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] border border-accent/50 px-2 py-0.5 text-accent">
                  In Progress
                </span>
              )}
              {selected.category === "volunteer" && (
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] border border-border-strong px-2 py-0.5 text-ink-muted">
                  Volunteer Community
                </span>
              )}
              {selected.collaborator && (
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Team: {selected.collaborator}
                </span>
              )}
            </div>

            <p className="mt-3 font-mono text-xs sm:text-sm text-ink-secondary leading-relaxed">
              {selected.plainEnglish}
            </p>

            {selected.id === "crisisswarm" && (
              <p className="mt-3 font-mono text-[11px] text-accent">
                6 Agents: {CRISISSWARM_AGENTS.join(" · ")}
              </p>
            )}

            {showDev && (
              <p className="mt-3 border-l-2 border-accent pl-3 font-mono text-[11px] text-ink-muted leading-relaxed">
                {selected.techSummary}
              </p>
            )}

            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              {selected.tags.join(" · ")}
            </p>

            <div className="mt-5 flex items-center gap-4">
              {selected.demoUrl && (
                <a
                  href={selected.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-accent hover:opacity-80"
                >
                  <span>Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {selected.githubUrl && (
                <a
                  href={selected.githubUrl}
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
        </div>
      ) : (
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
                    <span>Live</span>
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
      )}

      <CrisisSwarmDemo />

      <div className="mt-10 pt-4 border-t border-border-subtle">
        <a
          href="#logs"
          className="font-mono text-xs uppercase tracking-[0.18em] text-accent hover:opacity-80 transition-opacity"
        >
          Next: System Logs →
        </a>
      </div>
    </section>
  );
}
