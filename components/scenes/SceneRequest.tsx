"use client";

import React from "react";
import { ArrowDown } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { useAudience, type AudienceMode } from "@/components/ui/AudienceContext";
import { siteConfig } from "@/data/site";

const CHOICES: { id: AudienceMode; label: string; sub: string }[] = [
  { id: "hiring", label: "I'm hiring", sub: "Role, skills, CGPA & resume" },
  {
    id: "client",
    label: "I need something built",
    sub: "Blazze, Savaliya & WhatsApp enquiry",
  },
  { id: "exploring", label: "Just exploring", sub: "Live demos & system stories" },
];

export function SceneRequest() {
  const { mode, setMode } = useAudience();

  const subtitle =
    mode === "hiring"
      ? "Final-year B.Tech Computer Science student (CGPA 8.97) seeking a full-stack or AI-focused Software Engineer role."
      : mode === "client"
      ? "I build live company websites, 3D product showcases, POS platforms, and practical AI tools for real businesses."
      : `${siteConfig.role}. Don't just read my work. Try it.`;

  return (
    <section
      id="request"
      className="relative min-h-screen flex flex-col justify-between px-4 sm:px-8 sm:pr-24 pt-24 pb-10 max-w-6xl mx-auto"
    >
      <div className="my-auto py-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
          01 / REQUEST
        </p>

        <Heading tag="h1" size="display" className="text-ink-primary">
          {siteConfig.name}
        </Heading>

        <p className="mt-5 font-mono text-sm sm:text-base text-ink-secondary max-w-2xl leading-relaxed">
          {subtitle}
        </p>

        <div className="mt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-3">
            Choose your path (optional — or simply scroll)
          </p>
          <div className="flex flex-wrap gap-3">
            {CHOICES.map((choice) => {
              const active = mode === choice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setMode(choice.id)}
                  className={`text-left px-4 py-3 border transition-colors cursor-pointer ${
                    active
                      ? "border-accent bg-accent/10 text-ink-primary"
                      : "border-border-subtle bg-black text-ink-muted hover:border-border-strong hover:text-ink-primary"
                  }`}
                >
                  <div className="font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                    {choice.label}
                  </div>
                  <div className="font-mono text-[11px] text-ink-muted mt-1">
                    {choice.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle pt-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
          {siteConfig.location}
        </span>
        <a
          href="#flagships"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent hover:opacity-80 transition-opacity"
        >
          <span>Scroll to start</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
