"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

export function OpenSourceSection() {
  return (
    <section id="open-source" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow="Open Source" title="Selected" highlight="contributions" />

        <div className="space-y-3">
          {profile.openSource.map((item) => (
            <a
              key={item.org}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="glass-panel flex items-center justify-between gap-4 rounded-[24px] px-5 py-4"
            >
              <div>
                <p className="text-sm font-semibold text-[#0a0a0a]">{item.org}</p>
                <p className="mt-1 text-xs text-muted">{item.metric}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0a0a0a]" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
