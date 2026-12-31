"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";

export function BeyondSection() {
  return (
    <section id="beyond" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Beyond Code"
          title="Trails,"
          highlight="games, and hackathons"
        />

        <div className="flex flex-wrap justify-center gap-2">
          {profile.fun.items.map((item) => (
            <div
              key={item.title}
              className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs"
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span className="font-semibold text-[#0a0a0a]">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
