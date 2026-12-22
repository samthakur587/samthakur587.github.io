"use client";

import { LUXURY_EASE, SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";

export function SkillsSection() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Full-stack AI &"
          highlight="hardware tooling"
          subtitle="Hover over any core skill tile to reveal proficiency and focus domain across hardware, ML systems, and cloud infrastructure."
        />

        {/* Interactive monochrome hover-proficiency glass tiles */}
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 md:gap-5">
          {profile.skillHighlights.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.7,
                delay: Math.min(idx * 0.04, 0.3),
                ease: LUXURY_EASE,
              }}
              className="glass-card group relative flex flex-col items-center justify-center overflow-hidden rounded-[30px] px-4 py-7 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/[0.05] font-mono text-sm font-semibold text-[#0a0a0a] transition duration-500 group-hover:scale-90 group-hover:opacity-0">
                {skill.abbr}
              </div>
              <p className="mt-3.5 text-sm font-semibold text-[#0a0a0a] transition duration-500 group-hover:opacity-0">
                {skill.name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-faint transition duration-500 group-hover:opacity-0">
                {skill.category}
              </p>

              {/* Jet-black luxury slide-up hover veil */}
              <div className="pointer-events-none absolute inset-0 flex translate-y-full flex-col items-center justify-center rounded-[30px] bg-[#0a0a0a] px-3 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                <span className="font-mono text-2xl font-semibold">
                  {skill.level}%
                </span>
                <span className="mt-1 text-xs font-semibold">{skill.name}</span>
                <span className="mt-1.5 rounded-full bg-white/14 px-3 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-white/80">
                  {skill.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full categorized stack */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(profile.skills).map(([group, items], idx) => (
            <SlideReveal key={group} distance={24} delay={idx * 0.05}>
              <div className="glass-panel h-full rounded-[30px] p-6 sm:p-7">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0a0a0a]">
                  {group}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-black/[0.045] px-3 py-1 text-xs font-medium text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </SlideReveal>
          ))}
        </div>

        {/* Certifications */}
        <SlideReveal distance={30} delay={0.08} className="mt-16">
          <div className="glass-panel rounded-[34px] p-7 sm:p-9">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#0a0a0a]">
              <Award className="h-4 w-4 text-[#0a0a0a]" />
              <span>Certifications</span>
            </div>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {profile.certifications.map((cert) => (
                <a
                  key={cert.name}
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-subcard group flex flex-col justify-between rounded-[24px] p-5"
                >
                  <p className="text-sm font-medium leading-snug text-[#0a0a0a]">
                    {cert.name}
                  </p>
                  <div className="mt-3.5 flex items-center justify-between font-mono text-[11px] text-faint">
                    <span>{cert.issuer}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-black/45 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </SlideReveal>
      </div>
    </section>
  );
}
