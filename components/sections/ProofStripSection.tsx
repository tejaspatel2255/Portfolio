import React from "react";
import { proofFacts } from "@/data/site";

function renderMetricVisual(metric: string) {
  const parts = metric.split(/(\d+(?:\.\d+)?)/g);
  return parts.map((part, idx) => {
    if (/^\d+(?:\.\d+)?$/.test(part)) {
      const decimals = part.includes(".") ? part.split(".")[1].length : 0;
      return (
        <span
          key={idx}
          data-count-to={part}
          data-decimals={decimals}
          className="tabular-nums"
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function ProofStripSection() {
  return (
    <section
      id="proof-strip"
      aria-label="Key engineering metrics"
      className="border-y border-border-subtle bg-surface/60"
    >
      <div
        data-stagger-group
        className="max-w-7xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {proofFacts.map((item) => (
          <div
            key={item.metric}
            data-stagger-item
            className="transition-transform duration-200 ease-out hover:-translate-y-px motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div className="font-sans text-lg sm:text-xl font-semibold text-ink-primary">
              <span className="sr-only">{item.metric}</span>
              <span aria-hidden="true">{renderMetricVisual(item.metric)}</span>
            </div>
            <div className="mt-1 font-mono text-xs text-ink-muted">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
