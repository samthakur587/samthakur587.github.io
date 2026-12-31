"use client";

import { GitHubIcon } from "@/components/icons";
import { ScrollStack } from "@/components/portfolio/scroll-stack";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { ArrowUpRight, BookOpen } from "lucide-react";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative scroll-mt-0">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollStack
          items={profile.projects}
          label="project"
          header={
            <SectionHeading
              eyebrow="Projects"
              title="Four builds,"
              highlight="scroll to browse"
              subtitle="Keep scrolling and the next card rises into place."
            />
          }
          getKey={(project) => project.name}
          renderItem={(project) => (
            <article className="flex h-full flex-col overflow-y-auto rounded-[32px] bg-white/92 p-6 shadow-[0_22px_58px_-26px_rgba(10,10,14,0.16)] sm:p-8">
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
