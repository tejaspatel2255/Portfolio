"use client";

import React, { useSyncExternalStore } from "react";
import { Heading } from "@/components/ui/Heading";
import { StaticLayersFallback } from "@/components/canvas/StaticLayersFallback";
import { architectureLayers } from "@/data/skills";
import { use3DSupport } from "@/lib/use3DSupport";
import {
  getActiveLayer,
  subscribeActiveLayer,
} from "@/lib/scrollProgress";

export function HowIBuildSection() {
  const can3D = use3DSupport();
  const activeLayer = useSyncExternalStore(
    subscribeActiveLayer,
    getActiveLayer,
    () => -1
  );

  return (
    <section
      id="how-i-build"
      className="py-24 sm:py-36 border-t border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
        <div className="lg:col-span-7">
          <div>
            <p className="font-mono text-xs tracking-wide text-accent mb-3">
              02 · How I build
            </p>
            <div data-heading-wipe>
              <Heading tag="h2" size="h1" className="text-ink-primary">
                Four solid layers behind every product.
              </Heading>
            </div>
            <p className="mt-4 text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed">
              As you scroll, the layers separate to highlight each part of the
              stack, then come back together at the end.
            </p>
          </div>

          <div
            data-stagger-group
            className="mt-12 divide-y divide-border-subtle border-y border-border-subtle"
          >
            {architectureLayers.map((layer, idx) => {
              const isActive = activeLayer === idx;
              return (
                <div
                  key={layer.id}
                  data-arch-layer={idx}
                  data-stagger-item
                  className={`py-7 pl-4 border-l-2 transition-colors duration-200 motion-reduce:transition-none ${
                    isActive
                      ? "border-accent bg-surface/50"
                      : "border-transparent"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 pr-2">
                    <h3
                      className={`font-sans text-xl sm:text-2xl font-semibold transition-colors duration-200 motion-reduce:transition-none ${
                        isActive ? "text-accent" : "text-ink-primary"
                      }`}
                    >
                      {layer.name}
                    </h3>
                    <span className="font-mono text-xs text-accent">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {layer.summary}
                  </p>
                  <p
                    className={`mt-3 font-mono text-xs leading-relaxed transition-colors duration-200 motion-reduce:transition-none ${
                      isActive
                        ? "text-ink-primary font-medium"
                        : "text-ink-secondary"
                    }`}
                  >
                    {layer.skills.join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className={`lg:col-span-5 lg:sticky lg:top-24 flex justify-center lg:justify-end pt-4 ${
            can3D ? "lg:hidden" : ""
          }`}
        >
          <StaticLayersFallback separated />
        </div>
      </div>
    </section>
  );
}
