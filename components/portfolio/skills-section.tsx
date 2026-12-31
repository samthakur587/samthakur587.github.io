"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";

const compactGroups = [
  "Compilers & Hardware",
  "LLM & Distributed",
  "Languages",
] as const;

export function SkillsSection() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow="Skills" title="Core" highlight="stack" />

        <div className="space-y-4">
          {compactGroups.map((group) => (
            <div key={group} className="glass-panel rounded-[28px] p-5 sm:p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0a0a0a]">
                {group}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.skills[group].map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-black/[0.045] px-3 py-1 text-xs font-medium text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
