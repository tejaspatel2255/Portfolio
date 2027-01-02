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
              const isDimmed = activeLayer >= 0 && !isActive;
              return (
                <div
                  key={layer.id}
                  data-arch-layer={idx}
                  data-stagger-item
                  className={`py-7 pl-4 pr-2 border-l-2 transition-[background-color,border-color,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "border-accent bg-surface/55 opacity-100"
                      : isDimmed
                        ? "border-transparent opacity-80"
                        : "border-transparent opacity-100"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={`font-sans text-xl sm:text-2xl font-semibold transition-colors duration-200 motion-reduce:transition-none ${
                        isActive ? "text-accent" : "text-ink-primary"
                      }`}
                    >
                      {layer.name}
                    </h3>
                    <span
                      className={`font-mono text-xs text-accent transition-transform duration-200 motion-reduce:transition-none motion-reduce:transform-none ${
                        isActive ? "translate-x-0 font-semibold" : "translate-x-0"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {layer.summary}
                  </p>
                  <ul
                    data-skill-list
                    aria-label={`${layer.name} technologies`}
                    className="mt-3.5 flex flex-wrap gap-1.5"
                  >
                    {layer.skills.map((skill) => (
                      <li
                        key={skill}
                        data-skill-item
                        className={`px-2.5 py-1 rounded-sm border font-mono text-[11px] leading-tight transition-[transform,opacity,border-color,color,background-color] duration-200 ease-out hover:scale-[1.04] hover:opacity-100 hover:border-accent/60 hover:text-ink-primary motion-reduce:transition-none motion-reduce:transform-none ${
                          isActive
                            ? "border-accent/35 bg-background text-ink-primary opacity-100"
                            : "border-border-subtle bg-surface/50 text-ink-secondary opacity-90"
                        }`}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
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
          <StaticLayersFallback separated activeLayer={activeLayer} />
        </div>
      </div>
    </section>
  );
}
