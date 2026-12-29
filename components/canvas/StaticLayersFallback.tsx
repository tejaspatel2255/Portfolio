import React from "react";

const LAYERS = [
  { name: "Interface", tag: "01", role: "UI & Client State", accent: false },
  { name: "API", tag: "02", role: "Routes, Auth & Realtime", accent: true },
  { name: "AI", tag: "03", role: "Models, Agents & Vision", accent: false },
  { name: "Database", tag: "04", role: "Postgres, RLS & Offline", accent: false },
];

export function StaticLayersFallback({ separated = false }: { separated?: boolean }) {
  return (
    <div
      aria-label="Four software architecture layers"
      className={`flex flex-col ${separated ? "gap-4" : "gap-2"} w-full max-w-md`}
    >
      {LAYERS.map((layer) => (
        <div
          key={layer.name}
          className={`flex items-center justify-between px-5 py-4 border rounded-sm transition-colors ${
            layer.accent
              ? "bg-accent text-accent-foreground border-accent"
              : "bg-surface text-ink-primary border-border-strong"
          }`}
        >
          <div>
            <div className="font-sans text-base font-semibold tracking-tight">
              {layer.name}
            </div>
            <div
              className={`font-mono text-[11px] mt-0.5 ${
                layer.accent ? "text-accent-foreground/80" : "text-ink-muted"
              }`}
            >
              {layer.role}
            </div>
          </div>
          <span
            className={`font-mono text-xs ${
              layer.accent ? "text-accent-foreground/90" : "text-ink-muted"
            }`}
          >
            {layer.tag}
          </span>
        </div>
      ))}
    </div>
  );
}
