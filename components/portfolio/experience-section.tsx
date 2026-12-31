"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { SwipeStack } from "@/components/portfolio/swipe-stack";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Roles,"
          highlight="one at a time"
          subtitle="Swipe left or right to see the next role."
        />

        <SwipeStack
          items={profile.experience}
          label="role"
          getKey={(job) => `${job.company}-${job.role}`}
          renderItem={(job) => (
            <article className="glass-panel flex min-h-[280px] flex-col rounded-[32px] p-6 sm:min-h-[300px] sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] font-mono text-xs font-bold text-white">
                  {job.shortName}
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-[#0a0a0a]">{job.role}</h3>
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-muted transition hover:text-[#0a0a0a]"
                  >
                    <span>{job.company}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <p className="mt-2 font-mono text-xs text-faint">
                    {job.dates} · {job.location}
                  </p>
                </div>
              </div>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm leading-relaxed text-muted">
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

              <div className="mt-5 flex flex-wrap gap-1.5">
                {job.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-black/[0.05] px-3 py-1 font-mono text-[11px] text-[#0a0a0a]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          )}
        />
      </div>
    </section>
  );
}
