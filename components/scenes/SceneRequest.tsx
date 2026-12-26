"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { useAudience, type AudienceMode } from "@/components/ui/AudienceContext";
import { siteConfig } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const firingRef = useRef<HTMLDivElement>(null);
  const teaserRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (prefersReducedMotion || !isDesktop || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      if (introRef.current) {
        tl.to(introRef.current, { opacity: 0.25, y: -16, ease: "none", duration: 0.75 }, 0);
      }

      if (firingRef.current) {
        tl.fromTo(
          firingRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, ease: "none", duration: 0.35 },
          0.15
        );
      }

      if (teaserRef.current) {
        tl.fromTo(
          teaserRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, ease: "none", duration: 0.35 },
          0.55
        );
      }

      if (scrollHintRef.current) {
        tl.to(
          scrollHintRef.current,
          { opacity: 0.25, ease: "none", duration: 0.35 },
          0.55
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const modeNote =
    mode === "hiring"
      ? "Final-year B.Tech Computer Science student (CGPA 8.97) looking for a full-stack or AI-focused Software Engineer role."
      : mode === "client"
      ? "Available for client websites, 3D showcases, POS platforms, and practical AI integrations."
      : "Don't just read my work. Try it.";

  return (
    <section
      ref={sectionRef}
      id="request"
      className="relative min-h-screen md:min-h-[220vh]"
    >
      <div className="md:sticky md:top-0 min-h-screen flex flex-col justify-between px-4 sm:px-8 sm:pr-24 pt-24 pb-10 max-w-6xl mx-auto">
        <div ref={introRef} className="my-auto py-6">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
            01 / REQUEST // DORMANT NETWORK
          </p>

          <Heading tag="h1" size="display" className="text-ink-primary">
            {siteConfig.name.toUpperCase()}
          </Heading>

          <p className="mt-5 font-mono text-base sm:text-xl text-ink-primary max-w-2xl leading-relaxed">
            I build full-stack products and applied AI systems.
          </p>

          <p className="mt-2 font-mono text-xs sm:text-sm text-ink-muted max-w-2xl">
            {modeNote}
          </p>

          <div className="mt-8">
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
                    className={`text-left px-4 py-3 min-h-[44px] border transition-colors cursor-pointer ${
                      active
                        ? "border-accent bg-accent/10 text-ink-primary"
                        : "border-border-subtle bg-black/80 text-ink-muted hover:border-border-strong hover:text-ink-primary"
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

            {mode === "hiring" && (
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={siteConfig.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] bg-accent text-accent-foreground px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:opacity-90"
                >
                  View Resume (PDF)
                </a>
                <a
                  href="#flagships"
                  className="inline-flex items-center min-h-[44px] border border-border-strong px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-primary hover:border-accent hover:text-accent"
                >
                  Inspect Flagship Projects
                </a>
              </div>
            )}
          </div>
        </div>

        <div
          ref={firingRef}
          className="pointer-events-none font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4 opacity-0"
        >
          ● Request fired — Entering system architecture
        </div>

        <div className="flex items-center justify-between border-t border-border-subtle pt-4">
          <div ref={teaserRef} className="opacity-100 md:opacity-0">
            <a
              href="#flagships"
              className="inline-flex items-center min-h-[44px] font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-accent hover:opacity-80 transition-opacity"
            >
              Next: ERP Nexus →
            </a>
          </div>

          <a
            ref={scrollHintRef}
            href="#flagships"
            className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-[0.2em] text-ink-muted hover:text-accent transition-colors"
          >
            <span>Scroll to start</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
