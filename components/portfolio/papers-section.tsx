"use client";

import { LUXURY_EASE, SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { ArrowUpRight, BookMarked, FileText } from "lucide-react";
import { useState } from "react";

const paperTopics = [
  "All",
  "LLM Quantization",
  "GPU Compilers",
  "Computer Vision",
  "Statistical ML",
] as const;

type PaperTopic = (typeof paperTopics)[number];

export function PapersSection() {
  const [selectedTopic, setSelectedTopic] = useState<PaperTopic>("All");

  const visiblePapers =
    selectedTopic === "All"
      ? profile.papers
      : profile.papers.filter((p) => p.topic === selectedTopic);

  return (
    <section id="papers" className="relative scroll-mt-24 py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Papers I Read"
          title="Research reading log &"
          highlight="technical takeaways"
          subtitle="Papers I read on LLM quantization, GPU compilers, vision foundations, and statistical ML — distilled into engineering notes and code."
        />

        <div className="mb-10 flex justify-center">
          <div className="glass-pill inline-flex flex-wrap justify-center gap-1 rounded-full p-1.5">
            {paperTopics.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`relative rounded-full px-4 py-1.5 font-mono text-xs transition duration-300 ${
                    active
                      ? "font-semibold text-white"
                      : "text-muted hover:text-[#0a0a0a]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activePaperTopic"
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#0a0a0a] shadow-[0_8px_20px_-8px_rgba(10,10,14,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{topic}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          {visiblePapers.map((paper, idx) => (
            <SlideReveal
              key={paper.title}
              direction={idx % 2 === 0 ? "left" : "right"}
              distance={28}
              delay={idx * 0.05}
            >
              <article className="glass-card group rounded-[32px] p-7 sm:p-8">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.055] px-3.5 py-1 font-mono text-[11px] font-medium text-[#0a0a0a]">
                        <BookMarked className="h-3 w-3" />
                        {paper.topic}
                      </span>
                      <span className="rounded-full bg-black/[0.035] px-3 py-1 font-mono text-[11px] text-muted">
                        {paper.venue}
                      </span>
                      <span className="font-mono text-[11px] text-faint">
                        {paper.date}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-[#0a0a0a] sm:text-xl">
                      <a
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="transition duration-300 hover:opacity-70"
                      >
                        {paper.title}
                      </a>
                    </h3>

                    <p className="mt-1.5 font-mono text-xs text-faint">
                      {paper.authors}
                    </p>

                    <div className="glass-subcard mt-5 rounded-[22px] px-5 py-4 text-sm leading-relaxed text-muted">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0a0a0a]">
                        My Takeaway —{" "}
                      </span>
                      {paper.takeaway}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-row gap-2.5 md:flex-col md:items-stretch">
                    <a
                      href={paper.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-pill inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium text-[#0a0a0a]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#0a0a0a]" />
                      <span>Read Paper</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={paper.notesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-btn-primary inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold"
                    >
                      <span>{paper.notesLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </SlideReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
