import React from "react";

const PROOF_ITEMS = [
  { metric: "13 modules · 59 tables", label: "ERP Nexus production system" },
  { metric: "Up to 80% fewer API calls", label: "ScreenGuard frame caching" },
  { metric: "24 products · 4 categories", label: "Live at blazze.world" },
  { metric: "8.97 CGPA", label: "B.Tech CSE · CHARUSAT" },
];

export function ProofStripSection() {
  return (
    <section
      aria-label="Key engineering metrics"
      className="border-y border-border-subtle bg-surface/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {PROOF_ITEMS.map((item) => (
          <div key={item.metric}>
            <div className="font-sans text-lg sm:text-xl font-semibold text-ink-primary">
              {item.metric}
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
