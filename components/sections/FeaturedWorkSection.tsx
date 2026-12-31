import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { flagshipProjects } from "@/data/projects";

export function FeaturedWorkSection() {
  return (
    <section id="work" className="py-24 sm:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-16 sm:mb-24">
          <p className="font-mono text-xs tracking-wide text-accent mb-3">
            01 · Featured work
          </p>
          <div data-heading-wipe>
            <Heading tag="h2" size="h1" className="text-ink-primary">
              Four shipped systems, verified in production and code.
            </Heading>
          </div>
        </div>

        <div className="space-y-24 sm:space-y-36">
          {flagshipProjects.map((project, idx) => {
            const flip = idx % 2 === 1;
            const hostLabel = project.demoUrl
              ? project.demoUrl.replace(/^https?:\/\//, "")
              : project.githubUrl?.replace(/^https?:\/\//, "") ?? project.name;

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-12 sm:pt-16 border-t border-border-subtle"
              >
                {/* Plain browser frame with subtle counter-drift on desktop & hover zoom */}
                <div
                  data-project-drift
                  className={`lg:col-span-7 [perspective:1200px] ${
                    flip ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div
                    data-project-frame
                    data-tilt-dir={flip ? "right" : "left"}
                    className="group rounded-sm border border-border-strong bg-background overflow-hidden"
                  >
                    <div className="h-8 bg-surface border-b border-border-subtle px-3.5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="w-2 h-2 rounded-full bg-border-strong" />
                        <span className="w-2 h-2 rounded-full bg-border-strong" />
                        <span className="w-2 h-2 rounded-full bg-border-strong" />
                      </div>
                      <span className="font-mono text-[11px] text-ink-muted truncate">
                        {hostLabel}
                      </span>
                      <span className="w-6 shrink-0" aria-hidden="true" />
                    </div>

                    {project.screenshotUrl && (
                      <div className="relative aspect-[16/10] w-full bg-background overflow-hidden">
                        <Image
                          src={project.screenshotUrl}
                          alt={`${project.name} screenshot`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Project summary & one-by-one facts */}
                <div
                  data-stagger-group
                  className={`lg:col-span-5 ${
                    flip ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div data-stagger-item className="font-mono text-xs text-ink-muted mb-3">
                    0{idx + 1}{" "}
                    {project.clientLabel ? `· ${project.clientLabel}` : ""}
                  </div>

                  <div data-stagger-item>
                    <Heading tag="h3" size="h2" className="text-ink-primary">
                      {project.name}
                    </Heading>
                  </div>

                  <p data-stagger-item className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed">
                    {project.plainEnglish}
                  </p>

                  <p data-stagger-item className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {project.whatIBuilt}
                  </p>

                  <ul
                    data-fact-list
                    className="mt-5 space-y-2 text-sm font-medium text-ink-primary"
                  >
                    {project.highlights.map((fact) => (
                      <li
                        key={fact}
                        data-fact-item
                        className="flex items-start gap-2.5"
                      >
                        <span className="text-accent font-mono">·</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>

                  <p data-stagger-item className="mt-6 font-mono text-xs text-ink-muted leading-relaxed">
                    {project.tags.join(" · ")}
                  </p>

                  <div data-stagger-item className="mt-7 flex flex-wrap gap-3">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
