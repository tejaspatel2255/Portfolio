"use client";

import React, { useEffect, useState } from "react";
import { useAudience } from "@/components/ui/AudienceContext";

interface CrisisOption {
  id: string;
  label: string;
  jobs: { agent: string; task: string }[];
}

const EMERGENCIES: CrisisOption[] = [
  {
    id: "flood",
    label: "Coastal Flood",
    jobs: [
      { agent: "Commander", task: "Prioritize low-lying zones first" },
      { agent: "Triage", task: "Rank stranded medical calls" },
      { agent: "Resource", task: "Allocate boats & clean water" },
      { agent: "Routing", task: "Reroute around flooded roads" },
      { agent: "Comms", task: "Broadcast shelter coordinates" },
      { agent: "Reporter", task: "Compile live situation brief" },
    ],
  },
  {
    id: "outage",
    label: "Grid Power Outage",
    jobs: [
      { agent: "Commander", task: "Coordinate backup power plan" },
      { agent: "Triage", task: "Flag clinics & ICU priorities" },
      { agent: "Resource", task: "Dispatch mobile generators" },
      { agent: "Routing", task: "Clear fuel delivery corridors" },
      { agent: "Comms", task: "Send battery-saving SMS alerts" },
      { agent: "Reporter", task: "Log restored district status" },
    ],
  },
  {
    id: "landslide",
    label: "Highway Blockage",
    jobs: [
      { agent: "Commander", task: "Split response into two sectors" },
      { agent: "Triage", task: "Assess trapped vehicle needs" },
      { agent: "Resource", task: "Assign earthmovers & med kits" },
      { agent: "Routing", task: "Map alternate mountain bypass" },
      { agent: "Comms", task: "Warn incoming traffic early" },
      { agent: "Reporter", task: "Update clearance timeline" },
    ],
  },
];

export function CrisisSwarmDemo() {
  const { markDemoTried } = useAudience();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  const selected = EMERGENCIES.find((e) => e.id === selectedId) ?? null;

  useEffect(() => {
    if (!selected) return;
    if (visibleCount >= selected.jobs.length) return;
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, 320);
    return () => clearTimeout(timer);
  }, [selected, visibleCount]);

  const pickEmergency = (id: string) => {
    markDemoTried("crisisswarm");
    setSelectedId(id);
    setVisibleCount(1);
  };

  return (
    <div className="mt-8 border border-border-subtle bg-black/90 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent block">
            Simplified simulation — CrisisSwarm 6-Agent Dispatch
          </span>
          <p className="font-mono text-xs text-ink-secondary mt-1">
            Pick an emergency to watch the six agents divide the work.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {EMERGENCIES.map((em) => (
            <button
              key={em.id}
              type="button"
              onClick={() => pickEmergency(em.id)}
              className={`px-3 py-1.5 border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                selectedId === em.id
                  ? "border-accent bg-accent text-accent-foreground font-semibold"
                  : "border-border-strong text-ink-primary hover:border-accent hover:text-accent"
              }`}
            >
              {em.label}
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {selected.jobs.map((job, idx) => {
            const active = idx < visibleCount;
            return (
              <div
                key={job.agent}
                className={`border px-3 py-2.5 font-mono transition-opacity duration-300 ${
                  active
                    ? "border-accent/50 opacity-100"
                    : "border-border-subtle opacity-30"
                }`}
              >
                <div className="text-[10px] uppercase tracking-[0.16em] text-accent">
                  {job.agent}
                </div>
                <div className="text-xs text-ink-secondary mt-1">
                  {active ? job.task : "Waiting..."}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
