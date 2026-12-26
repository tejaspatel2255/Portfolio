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

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
            >
              Download Resume
            </Button>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="relative w-64 h-80 sm:w-72 sm:h-96 border border-border-strong overflow-hidden bg-black">
            <Image
              src="/images/portrait.jpg"
              alt={siteConfig.name}
              fill
              sizes="(max-width: 768px) 256px, 288px"
              className="object-cover grayscale contrast-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
