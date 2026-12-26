"use client";

import React from "react";
import { Heading } from "@/components/ui/Heading";
import { skillLayers } from "@/data/skills";
import { certifications } from "@/data/certifications";

export function SceneStack() {
  return (
    <section
      id="stack"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-24 max-w-6xl mx-auto border-t border-border-subtle"
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
        05 / STACK
      </p>
      <Heading tag="h2" size="h1" className="text-ink-primary mb-10">
        SYSTEM LAYERS
      </Heading>

      <div className="divide-y divide-border-subtle border-y border-border-subtle">
        {skillLayers.map((layer) => (
          <div
            key={layer.id}
            className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
          >
            <div className="md:col-span-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {layer.layer}
              </div>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {layer.plainEnglish}
              </p>
            </div>

            <div className="md:col-span-8 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs sm:text-sm text-ink-primary">
              {layer.items.map((item, idx) => (
                <span key={item}>
                  {item}
                  {idx < layer.items.length - 1 && (
                    <span className="text-ink-muted ml-4">/</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14">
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
    </section>
  );
}
