"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useAudience } from "@/components/ui/AudienceContext";

interface Scenario {
  label: string;
  history: number[];
  future: number[];
  outcome: "Buy" | "Hold" | "Sell";
  summary: string;
}

const SCENARIOS: Scenario[] = [
  {
    label: "Pattern A (Made-up series)",
    history: [42, 38, 45, 44, 52, 50, 58],
    future: [62, 68, 74],
    outcome: "Buy",
    summary: "Made-up chart climbed after a higher low (illustrative only).",
  },
  {
    label: "Pattern B (Made-up series)",
    history: [64, 68, 65, 62, 58, 55, 49],
    future: [44, 39, 36],
    outcome: "Sell",
    summary: "Made-up chart continued downward (illustrative only).",
  },
  {
    label: "Pattern C (Made-up series)",
    history: [50, 52, 49, 51, 50, 52, 50],
    future: [51, 50, 51],
    outcome: "Hold",
    summary: "Made-up chart stayed flat inside a narrow band (illustrative only).",
  },
];

function toPolyline(values: number[], startIdx: number, totalPoints: number): string {
  return values
    .map((v, i) => {
      const x = ((startIdx + i) / (totalPoints - 1)) * 220 + 10;
      const y = 76 - ((v - 30) / 50) * 62;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function PaperTradingDemo() {
  const { markDemoTried } = useAudience();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [guess, setGuess] = useState<"Buy" | "Hold" | "Sell" | null>(null);

  const scenario = SCENARIOS[scenarioIdx];
  const totalPts = scenario.history.length + scenario.future.length;
  const historyPoints = toPolyline(scenario.history, 0, totalPts);
  const futurePoints = toPolyline(
    [scenario.history[scenario.history.length - 1], ...scenario.future],
    scenario.history.length - 1,
    totalPts
  );

  const handleGuess = (choice: "Buy" | "Hold" | "Sell") => {
    markDemoTried("paper-trading");
    setGuess(choice);
  };

  const nextScenario = () => {
    setScenarioIdx((i) => (i + 1) % SCENARIOS.length);
    setGuess(null);
  };

  return (
    <div className="mt-5 border border-border-subtle bg-black/90 p-4 max-w-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          Simplified simulation — Made-up chart (no real prices)
        </span>
        <button
          type="button"
          onClick={nextScenario}
          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted hover:text-accent cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Next chart</span>
        </button>
      </div>

      <svg
        viewBox="0 0 240 84"
        aria-label="Illustrative trend line chart"
        className="w-full h-20 border border-border-subtle bg-black"
      >
        <polyline
          fill="none"
          stroke="#F5F5F5"
          strokeWidth="2"
          points={historyPoints}
        />
        {guess && (
          <polyline
            fill="none"
            stroke="#3DF5C5"
            strokeWidth="2"
            strokeDasharray="4 3"
            points={futurePoints}
          />
        )}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {(["Buy", "Hold", "Sell"] as const).map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => handleGuess(opt)}
            className={`px-3 py-1 border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
              guess === opt
                ? "border-accent bg-accent text-accent-foreground font-semibold"
                : "border-border-strong text-ink-primary hover:border-accent hover:text-accent"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <p className="mt-2.5 font-mono text-[11px] text-ink-secondary min-h-[1.25rem]">
        {guess
          ? `You picked ${guess}. ${scenario.summary}`
          : "Pick Buy, Hold, or Sell to reveal what this made-up chart did next."}
      </p>
    </div>
  );
}
