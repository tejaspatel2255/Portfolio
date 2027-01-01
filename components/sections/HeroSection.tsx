import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { HeroLayersFallbackSlot } from "@/components/canvas/HeroLayersFallbackSlot";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const nameWords = siteConfig.name.split(" ");

  return (
    <section
      id="hero"
      className="min-h-[calc(100vh-4rem)] flex items-center py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
        <div className="lg:col-span-7">
          <p
            className="hero-fade-up inline-flex items-center gap-2.5 font-mono text-xs tracking-wide text-accent mb-5"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="hero-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
              <span className="hero-pulse-dot relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>Built and Shipped · {siteConfig.location}</span>
          </p>

          <Heading tag="h1" size="display" className="text-ink-primary">
            {nameWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.22em] last:mr-0"
              >
                <span
                  className="hero-word inline-block"
                  style={{ animationDelay: `${50 + idx * 95}ms` }}
                >
                  {word}
                </span>
              </span>
            ))}
          </Heading>

          <p
            className="hero-fade-up mt-6 text-xl sm:text-2xl font-medium text-ink-secondary"
            style={{ animationDelay: "230ms" }}
          >
            {siteConfig.role}
          </p>

          <p
            className="hero-fade-up mt-4 text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed"
            style={{ animationDelay: "330ms" }}
          >
            Final-year B.Tech Computer Science student building full-stack
            products and applied AI systems.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <span
              className="hero-fade-up inline-block"
              style={{ animationDelay: "420ms" }}
            >
              <Button href="#work" variant="primary" size="lg">
                <span>View work</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
              </Button>
            </span>
            <span
              className="hero-fade-up inline-block"
              style={{ animationDelay: "495ms" }}
            >
              <Button
                href={siteConfig.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
              </Button>
            </span>
          </div>
        </div>

        <HeroLayersFallbackSlot />
      </div>
    </section>
  );
}
