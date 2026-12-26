"use client";

import React from "react";
import { Heading } from "@/components/ui/Heading";
import { stackLayers } from "@/data/site";

export function SceneStack() {
  return (
    <section
      id="stack"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 py-24 max-w-6xl mx-auto"
    >
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
        05 / STACK
      </p>
      <Heading tag="h2" size="h1" className="text-ink-primary mb-10">
        SYSTEM LAYERS
      </Heading>

      <div className="divide-y divide-border-subtle border-y border-border-subtle">
        {stackLayers.map((layer) => (
          <div
            key={layer.id}
            className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
          >
            <div className="md:col-span-4">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {layer.layer}
              </div>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {layer.plainEnglish}
              </p>
            </div>

            <div className="md:col-span-8 flex flex-wrap gap-x-6 gap-y-2">
              {layer.items.map((item) => (
                <div key={item.name} className="font-mono text-xs sm:text-sm">
                  <span className="text-ink-primary font-semibold">
                    {item.name}
                  </span>
                  <span className="text-ink-muted"> — {item.context}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
