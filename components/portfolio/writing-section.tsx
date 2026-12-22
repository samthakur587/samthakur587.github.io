"use client";

import { MediumIcon } from "@/components/icons";
import { SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

export function WritingSection() {
  return (
    <section id="writing" className="relative scroll-mt-24 py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Medium Blog"
          title="Articles, paper notes &"
          highlight="engineering guides"
          subtitle="Writing openly about low-bit quantization, open GPU compilers, vision models, and production LLM systems."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profile.articles.map((article, idx) => (
            <SlideReveal
              key={article.url}
              distance={28}
              delay={idx * 0.06}
              className={idx === 0 ? "md:col-span-2 lg:col-span-2" : ""}
            >
              <article className="glass-card group flex h-full flex-col rounded-[32px] p-7 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-black/[0.055] px-3.5 py-1 font-mono text-[11px] font-medium text-[#0a0a0a]">
                    {article.series}
                  </span>
                  <span className="font-mono text-xs text-faint">
                    {article.date}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-[#0a0a0a] sm:text-xl">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="transition duration-300 hover:opacity-70"
                  >
                    {article.title}
                  </a>
                </h3>

                <p className="mt-3.5 flex-1 text-sm leading-relaxed text-muted">
                  {article.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-black/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-faint"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0a0a0a] transition duration-300 group-hover:translate-x-1"
                  >
                    <span>Read on Medium</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            </SlideReveal>
          ))}
        </div>

        <SlideReveal delay={0.12} className="mt-12 text-center">
          <a
            href={profile.contact.medium}
            target="_blank"
            rel="noreferrer"
            className="glass-pill inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0a0a0a]"
          >
            <MediumIcon className="h-4 w-4 text-[#0a0a0a]" />
            <span>Follow @samthakur on Medium</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </SlideReveal>
      </div>
    </section>
  );
}
