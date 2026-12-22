"use client";

import { SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built"
          highlight="production systems"
          subtitle="From custom GPU compiler stacks and edge SLMs at C-DAC to multi-GPU industrial vision pipelines at Lincode and open-source ML compilers at Unify."
        />

        <div className="grid gap-7 lg:grid-cols-2">
          {profile.experience.map((job, idx) => (
            <SlideReveal
              key={`${job.company}-${job.role}`}
              direction={idx % 2 === 0 ? "left" : "right"}
              distance={32}
              delay={idx * 0.08}
            >
              <article className="glass-card group relative flex h-full flex-col rounded-[34px] p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] font-mono text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(10,10,14,0.35)]">
                      {job.shortName}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#0a0a0a] sm:text-xl">
                        {job.role}
                      </h3>
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-muted transition duration-300 hover:text-[#0a0a0a] sm:text-base"
                      >
                        <span>{job.company}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-faint">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#0a0a0a]/60" />
                    {job.dates}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#0a0a0a]/60" />
                    {job.location}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-black/[0.05] px-3 py-1 font-mono text-[11px] font-medium text-[#0a0a0a]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-3 pt-2 text-sm leading-relaxed text-muted">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a0a0a]/55"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </SlideReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
