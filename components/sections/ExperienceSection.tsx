import React from "react";
import { Heading } from "@/components/ui/Heading";
import { DegreeJourney } from "@/components/ui/DegreeJourney";
import { experienceLogs } from "@/data/experience";

const TYPE_LABELS = {
  work: "Experience",
  hackathon: "Hackathon",
  education: "Education",
};

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs tracking-wide text-accent mb-3">
            03 · Experience & Education
          </p>
          <div data-heading-wipe>
            <Heading tag="h2" size="h1" className="text-ink-primary">
              Internships, client work, hackathons, and degree.
            </Heading>
          </div>
        </div>

        <DegreeJourney />

        <div data-timeline-wrap className="relative pl-6 sm:pl-10">
          {/* Background track + scroll-drawn accent line */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-px bg-border-subtle"
          />
          <div
            aria-hidden="true"
            data-timeline-line
            className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent origin-top"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            {experienceLogs.map((entry) => (
              <article
                key={entry.id}
                data-timeline-entry
                className="group/exp relative py-8 px-3 -mx-3 rounded-sm grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start transition-colors duration-200 hover:bg-surface/40 motion-reduce:transition-none"
              >
                {/* Milestone node aligned to the vertical timeline axis */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-[31px] top-10 w-2 h-2 rounded-full border border-border-strong bg-background transition-colors duration-200 group-hover/exp:border-accent group-hover/exp:bg-accent motion-reduce:transition-none"
                />

                <div className="md:col-span-3">
                  <div className="font-mono text-xs text-accent">
                    {TYPE_LABELS[entry.type]}
                  </div>
                  <div className="mt-1 font-mono text-xs text-ink-muted">
                    {entry.period}
                  </div>
                </div>

                <div className="md:col-span-9">
                  <h3 className="font-sans text-lg sm:text-xl font-semibold text-ink-primary transition-transform duration-200 ease-out group-hover/exp:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none">
                    {entry.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-ink-muted">
                    {entry.organization}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed max-w-3xl">
                    {entry.plainEnglish}
                  </p>
                  <p className="mt-3 font-mono text-xs text-ink-muted transition-colors duration-200 group-hover/exp:text-ink-secondary motion-reduce:transition-none">
                    {entry.tags.join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
