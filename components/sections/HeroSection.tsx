"use client";

import React, { useSyncExternalStore } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { StaticLayersFallback } from "@/components/canvas/StaticLayersFallback";
import { siteConfig } from "@/data/site";

function subscribe() {
  return () => {};
}

function has3DSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroSection() {
  const can3D = useSyncExternalStore(subscribe, has3DSupport, () => false);

  return (
    <section
      id="hero"
      className="min-h-[calc(100vh-4rem)] flex items-center py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-wide text-accent mb-5">
            Built and Shipped · {siteConfig.location}
          </p>

          <Heading tag="h1" size="display" className="text-ink-primary">
            {siteConfig.name}
          </Heading>

          <p className="mt-6 text-xl sm:text-2xl font-medium text-ink-secondary">
            {siteConfig.role}
          </p>

          <p className="mt-4 text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed">
            Final-year B.Tech Computer Science student building full-stack
            products and applied AI systems.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#work" variant="primary" size="lg">
              <span>View work</span>
              <ArrowDown className="w-4 h-4" />
            </Button>
            <Button
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div
          className={`lg:col-span-5 flex justify-center lg:justify-end ${
            can3D ? "lg:hidden" : ""
          }`}
        >
          <StaticLayersFallback />
        </div>
      </div>
    </section>
  );
}
