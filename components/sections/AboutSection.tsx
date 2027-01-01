import React from "react";
import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import { certifications } from "@/data/certifications";
import { aboutData, siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 border-t border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <div
            data-portrait-reveal
            className="group/portrait relative w-full max-w-sm aspect-[4/5] rounded-sm border border-border-subtle bg-surface overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-[0_14px_34px_-18px_rgba(17,17,19,0.16)] motion-reduce:transition-none"
          >
            <Image
              src="/images/portrait-cutout.png"
              alt={siteConfig.name}
              fill
              sizes="(max-width: 1024px) 100vw, 384px"
              className="object-contain object-bottom transition-transform duration-500 ease-out group-hover/portrait:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover/portrait:scale-100"
            />
          </div>
        </div>

        <div data-stagger-group className="lg:col-span-7">
          <p data-stagger-item className="font-mono text-xs tracking-wide text-accent mb-3">
            05 · About
          </p>
          <div data-heading-wipe>
            <Heading tag="h2" size="h1" className="text-ink-primary">
              Engineer in training, shipping practical software.
            </Heading>
          </div>

          <p data-stagger-item className="mt-6 text-base sm:text-lg text-ink-secondary leading-relaxed">
            {aboutData.bio}
          </p>

          <div data-stagger-item className="mt-6 flex flex-wrap gap-6 font-mono text-xs text-ink-muted">
            <span>
              CGPA: <strong className="text-ink-primary">8.97</strong>
            </span>
            <span>Location: {siteConfig.location}</span>
          </div>

          <div data-stagger-item className="mt-12">
            <h3 className="font-mono text-xs tracking-wide text-accent mb-4">
              Certifications
            </h3>
            <div
              data-cert-list
              className="divide-y divide-border-subtle border-y border-border-subtle"
            >
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  data-cert-item
                  className="group/cert py-3.5 px-2 -mx-2 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-1 transition-colors duration-200 hover:bg-surface/50 motion-reduce:transition-none"
                >
                  <div>
                    <p className="text-sm font-medium text-ink-primary transition-transform duration-200 ease-out group-hover/cert:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none">
                      {cert.title}
                    </p>
                    <p className="font-mono text-xs text-ink-muted">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-ink-muted shrink-0">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
