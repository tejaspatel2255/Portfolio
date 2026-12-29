import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { flagshipProjects } from "@/data/projects";

export function FeaturedWorkSection() {
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-16 sm:mb-20">
          <p className="font-mono text-xs tracking-wide text-accent mb-3">
            01 · Featured work
          </p>
          <Heading tag="h2" size="h1" className="text-ink-primary">
            Four shipped systems, verified in production and code.
          </Heading>
        </div>

        <div className="space-y-24 sm:space-y-32">
          {flagshipProjects.map((project, idx) => (
            <article
              key={project.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-12 border-t border-border-subtle"
            >
              <div className="lg:col-span-7">
                {project.screenshotUrl ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border-subtle bg-surface">
                    <Image
                      src={project.screenshotUrl}
                      alt={`${project.name} live screenshot`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] w-full rounded-sm border border-border-subtle bg-surface flex flex-col justify-between p-8 sm:p-10">
                    <div className="font-mono text-xs text-ink-muted">
                      {project.clientLabel ?? `Project 0${idx + 1}`}
                    </div>
                    <div>
                      <p className="font-sans text-2xl sm:text-3xl font-semibold text-ink-primary max-w-md">
                        {project.name}
                      </p>
                      <p className="mt-3 font-mono text-xs text-ink-muted max-w-md">
                        {project.id === "erp-nexus"
                          ? "Live deployment opens on a credentialed login screen; source repository and architecture details are public."
                          : "Live URL pending redeployment; full source code and Playwright verification results are on GitHub."}
                      </p>
                    </div>
                    <div className="font-mono text-xs text-accent">
                      {project.highlights.join(" · ")}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                <div className="font-mono text-xs text-ink-muted mb-3">
                  0{idx + 1} {project.clientLabel ? `· ${project.clientLabel}` : ""}
                </div>

                <Heading tag="h3" size="h2" className="text-ink-primary">
                  {project.name}
                </Heading>

                <p className="mt-4 text-base text-ink-secondary leading-relaxed">
                  {project.plainEnglish}
                </p>

                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  {project.whatIBuilt}
                </p>

                <ul className="mt-5 space-y-1.5 text-sm text-ink-primary">
                  {project.highlights.map((fact) => (
                    <li key={fact} className="flex items-start gap-2">
                      <span className="text-accent font-mono">·</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 font-mono text-xs text-ink-muted">
                  {project.tags.join(" · ")}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  {project.demoUrl && (
                    <Button
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <span>Live site</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="md"
                    >
                      <span>Source code</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
