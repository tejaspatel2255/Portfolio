"use client";

import React from "react";
import { Terminal } from "lucide-react";
import { useAudience, type AudienceMode } from "@/components/ui/AudienceContext";
import { siteConfig } from "@/data/site";

const MODES: { id: AudienceMode; label: string }[] = [
  { id: "hiring", label: "Hiring" },
  { id: "client", label: "Client" },
  { id: "exploring", label: "Exploring" },
];

export function Header() {
  const { mode, setMode } = useAudience();

  const openTerminal = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-4 flex items-center justify-between pointer-events-none">
      <a
        href="#request"
        className="pointer-events-auto font-display text-sm sm:text-base font-black uppercase tracking-[0.2em] text-ink-primary hover:text-accent transition-colors"
      >
        {siteConfig.name}
      </a>

      <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
        <div
          role="group"
          aria-label="Audience mode"
          className="flex items-center border border-border-subtle bg-black/80 p-0.5"
        >
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-2.5 py-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  active
                    ? "bg-accent text-accent-foreground font-semibold"
                    : "text-ink-muted hover:text-ink-primary"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={openTerminal}
          aria-label="Open command terminal (Ctrl+K)"
          className="hidden sm:inline-flex items-center gap-1.5 border border-border-subtle bg-black/80 px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted hover:border-accent hover:text-accent transition-colors cursor-pointer"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Ctrl+K</span>
        </button>
      </div>
    </header>
  );
}
