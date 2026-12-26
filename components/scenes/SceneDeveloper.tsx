"use client";

import React from "react";
import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { useAudience } from "@/components/ui/AudienceContext";
import { aboutData, siteConfig } from "@/data/site";

export function SceneDeveloper() {
  const { mode } = useAudience();

  return (
    <section
      id="developer"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-8 sm:pr-24 py-24 max-w-6xl mx-auto border-t border-border-subtle"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-3">
            06 / DEVELOPER
          </p>
          <Heading tag="h2" size="h1" className="text-ink-primary">
            {aboutData.headline}
          </Heading>

          <p className="mt-5 font-mono text-sm sm:text-base text-ink-secondary leading-relaxed">
            {aboutData.plainEnglish}
          </p>

          <p className="mt-4 font-mono text-xs sm:text-sm text-ink-muted leading-relaxed">
            {aboutData.bio}
          </p>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-accent">CGPA: 8.97</span>
            <span className="text-ink-primary">{siteConfig.location}</span>
          </div>

          {mode === "hiring" && (
            <p className="mt-4 border-l-2 border-accent pl-3 font-mono text-xs sm:text-sm text-ink-primary">
              {aboutData.hiringNote}
            </p>
          )}

          {mode === "client" && (
            <p className="mt-4 border-l-2 border-accent pl-3 font-mono text-xs sm:text-sm text-ink-primary">
              {aboutData.clientNote}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
            >
              Download Resume
            </Button>

            <a
              href="#response"
              className="font-mono text-xs uppercase tracking-[0.18em] text-accent hover:opacity-80 transition-opacity"
            >
              Next: Response // 200 OK →
            </a>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="relative w-64 h-80 sm:w-72 sm:h-96 border border-border-strong bg-black overflow-hidden">
            <Image
              src="/images/portrait-cutout.png"
              alt={siteConfig.name}
              fill
              sizes="(max-width: 768px) 256px, 288px"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
