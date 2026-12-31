"use client";

import { ScrollStack } from "@/components/portfolio/scroll-stack";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

function isCurrentRole(dates: string) {
  return dates.includes("Present");
}

export function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-0">
      <div>
        <ScrollStack
          items={profile.experience}
          label="role"
          header={<SectionHeading eyebrow="Experience" compact />}
          getKey={(job) => `${job.company}-${job.role}`}
          highlighted={(job) => isCurrentRole(job.dates)}
          renderItem={(job) => {
            const current = isCurrentRole(job.dates);
            return (
              <article className="flex h-full flex-col overflow-y-auto px-5 pb-32 pt-[7.4rem] sm:px-10 sm:pb-32 sm:pt-[7.8rem]">
                {current ? (
                  <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                    </span>
                    Current role
                  </p>
                ) : null}
                <div className="flex items-start gap-4">
                  <div className="relative h-11 w-11 shrink-0">
                    {current ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute -inset-[3px] rounded-full border-2 border-emerald-500"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -inset-[3px] rounded-full border-2 border-emerald-400 animate-live-boundary"
                        />
                      </>
                    ) : null}
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#0a0a0a] font-mono text-xs font-bold text-white">
                      {job.shortName}
                    </div>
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
            );
          }}
        />
      </div>
    </section>
  );
}
