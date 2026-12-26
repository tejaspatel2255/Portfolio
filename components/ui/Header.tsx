"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, FileText, Terminal, Volume2, VolumeX, X } from "lucide-react";
import { useAudience, type AudienceMode } from "@/components/ui/AudienceContext";
import { siteConfig } from "@/data/site";

const SCENES = [
  { id: "request", num: "01", label: "Request" },
  { id: "flagships", num: "02", label: "Flagships" },
  { id: "network", num: "03", label: "Network" },
  { id: "logs", num: "04", label: "Logs" },
  { id: "stack", num: "05", label: "Stack" },
  { id: "developer", num: "06", label: "Developer" },
  { id: "response", num: "07", label: "Response" },
];

const MODES: { id: AudienceMode; label: string }[] = [
  { id: "hiring", label: "Hiring" },
  { id: "client", label: "Client" },
  { id: "exploring", label: "Exploring" },
];

export function Header() {
  const { mode, setMode, soundEnabled, toggleSound } = useAudience();
  const [indexOpen, setIndexOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndexOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIndexOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const openTerminal = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-border-subtle bg-black/90 px-3 sm:px-8 h-14 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 sm:gap-6 min-w-0">
        <a
          href="#request"
          className="font-display text-xs sm:text-base font-black uppercase tracking-[0.14em] sm:tracking-[0.2em] text-ink-primary hover:text-accent transition-colors whitespace-nowrap truncate"
        >
          {siteConfig.name}
        </a>

        <div ref={menuRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setIndexOpen((v) => !v)}
            aria-expanded={indexOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-1 min-h-[44px] px-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-ink-muted hover:text-accent transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="sm:hidden">Index</span>
            <span className="hidden sm:inline">Project Index</span>
            {indexOpen ? (
              <X className="w-3.5 h-3.5 text-accent" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {indexOpen && (
            <nav
              role="menu"
              aria-label="Scene index"
              className="absolute left-0 top-full mt-3 w-56 border border-border-strong bg-black py-1.5 z-50"
            >
              {SCENES.map((scene) => (
                <a
                  key={scene.id}
                  role="menuitem"
                  href={`#${scene.id}`}
                  onClick={() => setIndexOpen(false)}
                  className="flex items-center justify-between px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-secondary hover:bg-surface-hover hover:text-accent transition-colors"
                >
                  <span>{scene.label}</span>
                  <span className="text-ink-muted text-[10px]">{scene.num}</span>
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        <div
          role="group"
          aria-label="Audience mode"
          className="hidden lg:flex items-center border border-border-subtle bg-black p-0.5"
        >
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer ${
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
          onClick={toggleSound}
          aria-label={soundEnabled ? "Mute system audio" : "Enable system audio"}
          aria-pressed={soundEnabled}
          className="inline-flex items-center gap-1 min-h-[40px] border border-border-subtle bg-black px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted hover:border-accent hover:text-accent transition-colors cursor-pointer"
          title={soundEnabled ? "Sound ON" : "Sound OFF"}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-accent" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
          <span className="hidden xl:inline">{soundEnabled ? "SFX ON" : "SFX OFF"}</span>
        </button>

        <button
          type="button"
          onClick={openTerminal}
          aria-label="Open command terminal (Ctrl+K)"
          className="hidden sm:inline-flex items-center gap-1.5 border border-border-subtle bg-black px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted hover:border-accent hover:text-accent transition-colors cursor-pointer"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Ctrl+K</span>
        </button>

        <a
          href={siteConfig.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[40px] border border-accent bg-accent/10 px-2.5 sm:px-3 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-accent hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Resume</span>
        </a>
      </div>
    </header>
  );
}
