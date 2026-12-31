"use client";

import { MediumIcon } from "@/components/icons";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { SwipeStack } from "@/components/portfolio/swipe-stack";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

export function WritingSection() {
  return (
    <section id="writing" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Medium"
          title="Three recent"
          highlight="posts"
          subtitle="Swipe left or right for the next note."
        />

        <SwipeStack
          items={profile.articles}
          label="post"
          getKey={(article) => article.url}
          renderItem={(article) => (
            <article className="glass-panel flex min-h-[280px] flex-col rounded-[32px] p-6 sm:min-h-[300px] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-black/[0.055] px-3 py-1 font-mono text-[11px] font-medium text-[#0a0a0a]">
                  {article.series}
                </span>
                <span className="font-mono text-xs text-faint">{article.date}</span>
              </div>

              <h3 className="mt-5 text-xl font-semibold leading-snug text-[#0a0a0a] sm:text-2xl">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:opacity-70"
                >
                  {article.title}
                </a>
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                {article.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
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
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0a0a0a]"
                >
                  <span>Read on Medium</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          )}
        />

        <div className="mt-8 text-center">
          <a
            href={profile.contact.medium}
            target="_blank"
            rel="noreferrer"
            className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-[#0a0a0a]"
          >
            <MediumIcon className="h-4 w-4" />
            <span>More on Medium</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
