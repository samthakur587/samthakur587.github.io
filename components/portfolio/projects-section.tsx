"use client";

import { GitHubIcon } from "@/components/icons";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { SwipeStack } from "@/components/portfolio/swipe-stack";
import { profile } from "@/data/profile";
import { ArrowUpRight, BookOpen } from "lucide-react";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Four builds,"
          highlight="swipe to browse"
          subtitle="Swipe left or right to move through the stack."
        />

        <SwipeStack
          items={profile.projects}
          label="project"
          getKey={(project) => project.name}
          renderItem={(project) => (
            <article className="glass-panel flex min-h-[320px] flex-col rounded-[32px] p-6 sm:min-h-[340px] sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                    {project.category} · {project.year}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#0a0a0a] sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{project.subtitle}</p>
                </div>
                <span className="shrink-0 rounded-full bg-black/[0.05] px-3 py-1 font-mono text-[11px] text-[#0a0a0a]">
                  {project.language}
                </span>
              </div>

              <p className="mt-5 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/[0.045] px-3 py-1 font-mono text-[11px] text-[#0a0a0a]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {project.docsUrl ? (
                  <a
                    href={project.docsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-[#0a0a0a]"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Docs</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </article>
          )}
        />
      </div>
    </section>
  );
}
