"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-t border-line/70 bg-white/55 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built"
          highlight="production systems"
          subtitle="From custom GPU compiler stacks and edge SLMs at C-DAC to multi-GPU industrial vision pipelines at Lincode and open-source ML compilers at Unify."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {profile.experience.map((job, idx) => (
            <motion.article
              key={`${job.company}-${job.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative flex flex-col rounded-3xl border border-line bg-gradient-to-tr from-white via-white to-spruce/10 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-spruce/35 hover:shadow-xl hover:shadow-spruce/10 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-spruce font-mono text-sm font-semibold text-white shadow-sm">
                    {job.shortName}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                      {job.role}
                    </h3>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-sage transition hover:text-spruce sm:text-base"
                    >
                      <span>{job.company}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-faint">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-spruce/70" />
                  {job.dates}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-spruce/70" />
                  {job.location}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-spruce/15 bg-wash px-2.5 py-0.5 font-mono text-[11px] font-medium text-spruce"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-line/80 pt-5 text-sm leading-relaxed text-muted">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
