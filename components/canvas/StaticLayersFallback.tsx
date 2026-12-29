import React from "react";

const LAYERS = [
  { name: "Interface", tag: "01", accent: false },
  { name: "API", tag: "02", accent: true },
  { name: "AI", tag: "03", accent: false },
  { name: "Database", tag: "04", accent: false },
];

export function StaticLayersFallback({ separated = false }: { separated?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex flex-col ${separated ? "gap-3.5" : "gap-1.5"} w-full max-w-sm`}
    >
      {LAYERS.map((layer) => (
        <div
          key={layer.name}
          className={`flex items-center justify-between px-4 py-3.5 border rounded-sm ${
            layer.accent
              ? "bg-accent text-accent-foreground border-accent"
              : "bg-surface text-ink-primary border-border-strong"
          }`}
        >
          <span className="font-sans text-sm font-semibold">{layer.name}</span>
          <span
            className={`font-mono text-xs ${
              layer.accent ? "text-accent-foreground/80" : "text-ink-muted"
            }`}
          >
            {layer.tag}
          </span>
        </div>
      ))}
    </div>
  );
}
