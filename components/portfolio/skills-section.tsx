"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";

export function SkillsSection() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Full-stack AI &"
          highlight="hardware tooling"
          subtitle="Hover over any core skill tile to see proficiency and focus domain across hardware, ML systems, and cloud infrastructure."
        />

        {/* Interactive hover-proficiency skill orbs */}
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 md:gap-5">
          {profile.skillHighlights.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
              className="group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-spruce/20 bg-white px-4 py-6 text-center shadow-xs transition duration-300 hover:border-spruce hover:shadow-md hover:shadow-spruce/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-spruce/25 bg-wash font-mono text-sm font-bold text-spruce transition duration-300 group-hover:scale-95 group-hover:opacity-25">
                {skill.abbr}
              </div>
              <p className="mt-3 text-sm font-semibold text-foreground transition group-hover:opacity-20">
                {skill.name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-faint transition group-hover:opacity-20">
                {skill.category}
              </p>

              {/* Hover proficiency overlay */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-spruce/92 px-3 text-white opacity-0 transition duration-300 group-hover:opacity-100">
                <span className="font-mono text-2xl font-bold">
                  {skill.level}%
                </span>
                <span className="mt-1 text-xs font-medium text-white/90">
                  {skill.name}
                </span>
                <span className="mt-1 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/90">
                  {skill.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full categorized stack */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(profile.skills).map(([group, items]) => (
            <div
              key={group}
              className="rounded-2xl border border-line bg-white p-5 shadow-xs"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-spruce">
                {group}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-background px-2.5 py-1 text-xs text-muted ring-1 ring-line/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-14 rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-spruce">
            <Award className="h-4 w-4" />
            <span>Certifications</span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {profile.certifications.map((cert) => (
              <a
                key={cert.name}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-line bg-background/70 p-4 transition hover:border-spruce/35 hover:bg-wash/60"
              >
                <p className="text-sm font-medium leading-snug text-foreground group-hover:text-spruce">
                  {cert.name}
                </p>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-faint">
                  <span>{cert.issuer}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-spruce opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
