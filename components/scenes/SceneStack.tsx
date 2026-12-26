"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heading } from "@/components/ui/Heading";
import { skillLayers } from "@/data/skills";
import { certifications } from "@/data/certifications";

gsap.registerPlugin(ScrollTrigger);

export function SceneStack() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>("[data-stack-layer]");
      layers.forEach((layer, idx) => {
        gsap.fromTo(
          layer,
          { y: idx * -10, opacity: 0.55 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              end: "center center",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stack"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-24 max-w-6xl mx-auto border-t border-border-subtle"
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
        05 / STACK
      </p>
      <Heading tag="h2" size="h1" className="text-ink-primary mb-10">
        SYSTEM LAYERS
      </Heading>

      <div className="space-y-4 max-w-3xl">
        {skillLayers.map((layer) => (
          <div
            key={layer.id}
            data-stack-layer
            className="border border-border-subtle bg-black/85 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {layer.layer}
              </div>
              <p className="font-mono text-[11px] text-ink-muted">
                {layer.plainEnglish}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs sm:text-sm text-ink-primary">
              {layer.items.map((item, idx) => (
                <span key={item}>
                  {item}
                  {idx < layer.items.length - 1 && (
                    <span className="text-ink-muted ml-3">/</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-4">
          VERIFIED CERTIFICATIONS
        </p>
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <p className="font-mono text-xs sm:text-sm text-ink-primary">
                  {cert.title}
                </p>
                <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                  {cert.issuer}
                </p>
              </div>
              <span className="font-mono text-xs text-accent shrink-0">
                {cert.date}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 pt-4 border-t border-border-subtle max-w-3xl">
        <a
          href="#developer"
          className="font-mono text-xs uppercase tracking-[0.18em] text-accent hover:opacity-80 transition-opacity"
        >
          Next: Developer →
        </a>
      </div>
    </section>
  );
}
