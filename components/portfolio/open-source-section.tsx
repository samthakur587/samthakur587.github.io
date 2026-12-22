"use client";

import { SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { ArrowUpRight, GitPullRequest, Quote } from "lucide-react";

export function OpenSourceSection() {
  return (
    <section id="open-source" className="relative scroll-mt-24 py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Open Source"
          title="Contributing to"
          highlight="ML frameworks & compilers"
          subtitle="Shipping cross-framework operators, OpenVINO backend support, and universal shader IR passes."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {profile.openSource.map((item, idx) => (
            <SlideReveal key={item.org} distance={28} delay={idx * 0.08}>
              <article className="glass-card group flex h-full flex-col rounded-[32px] p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.055] px-3.5 py-1 font-mono text-xs font-semibold text-[#0a0a0a]">
                    <GitPullRequest className="h-3.5 w-3.5" />
                    {item.metric}
                  </span>
                  <span className="font-mono text-[11px] text-faint">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-[#0a0a0a]">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition duration-300 hover:opacity-70"
                  >
                    <span>{item.org}</span>
                    <ArrowUpRight className="h-4 w-4 text-black/45 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
                  </a>
                </h3>

                <p className="mt-3.5 flex-1 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            </SlideReveal>
          ))}
        </div>

        {/* Endorsement / Recommendation */}
        {profile.recommendations.map((rec) => (
          <SlideReveal key={rec.name} distance={32} delay={0.1}>
            <blockquote className="glass-panel mx-auto mt-14 max-w-4xl rounded-[36px] p-8 sm:p-11">
              <Quote className="h-8 w-8 text-black/20" />
              <p className="mt-5 text-base leading-relaxed text-[#0a0a0a] sm:text-lg">
                &ldquo;{rec.quote}&rdquo;
              </p>
              <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 pt-2">
                <div>
                  <a
                    href={rec.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#0a0a0a] transition hover:opacity-70"
                  >
                    <span>{rec.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <p className="text-xs text-muted">{rec.title}</p>
                </div>
                <span className="font-mono text-xs text-faint">
                  LinkedIn · {rec.date}
                </span>
              </footer>
            </blockquote>
          </SlideReveal>
        ))}
      </div>
    </section>
  );
}
