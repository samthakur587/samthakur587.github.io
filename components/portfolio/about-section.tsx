"use client";

import { SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { GraduationCap, MapPin } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow="About" />

        <SlideReveal distance={24}>
          <div className="glass-panel rounded-[32px] p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/[0.045] px-3.5 py-1.5 font-mono text-xs font-medium text-[#0a0a0a]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{profile.location}</span>
            </div>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
              <p>{profile.summary}</p>
              <p>{profile.extra}</p>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-[22px] bg-black/[0.035] px-4 py-4">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#0a0a0a]" />
              <div>
                <p className="text-sm font-semibold text-[#0a0a0a]">
                  {profile.education.degree}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {profile.education.school} · {profile.education.years}
                </p>
              </div>
            </div>
          </div>
        </SlideReveal>
      </div>
    </section>
  );
}
