"use client";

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
    <section
      id="papers"
      className="relative scroll-mt-20 border-t border-line/70 bg-white/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Papers I Read"
          title="Research reading log &"
          highlight="technical takeaways"
          subtitle="Papers I read on LLM quantization, GPU compilers, vision foundations, and statistical ML — distilled into engineering notes and code."
        />

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {paperTopics.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                  active
                    ? "bg-spruce font-medium text-white shadow-sm"
                    : "border border-line bg-white text-muted hover:border-spruce/40 hover:text-spruce"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        <div className="space-y-5">
          {visiblePapers.map((paper, idx) => (
            <motion.article
              key={paper.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group rounded-3xl border border-line bg-white p-6 shadow-xs transition duration-200 hover:border-spruce/35 hover:shadow-lg hover:shadow-spruce/[0.07] sm:p-7"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-wash px-3 py-0.5 font-mono text-[11px] font-medium text-spruce">
                      <BookMarked className="h-3 w-3" />
                      {paper.topic}
                    </span>
                    <span className="rounded-full border border-line bg-background px-2.5 py-0.5 font-mono text-[11px] text-faint">
                      {paper.venue}
                    </span>
                    <span className="font-mono text-[11px] text-faint">
                      {paper.date}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground transition group-hover:text-spruce sm:text-xl">
                    <a href={paper.paperUrl} target="_blank" rel="noreferrer">
                      {paper.title}
                    </a>
                  </h3>

                  <p className="mt-1 font-mono text-xs text-faint">
                    {paper.authors}
                  </p>

                  <div className="mt-4 rounded-2xl border-l-[3px] border-sage bg-background/90 px-4 py-3 text-sm leading-relaxed text-muted">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-spruce">
                      My Takeaway:{" "}
                    </span>
                    {paper.takeaway}
                  </div>
                </div>

                <div className="flex shrink-0 flex-row gap-2.5 md:flex-col md:items-stretch">
                  <a
                    href={paper.paperUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-background px-4 py-2 text-xs font-semibold text-foreground transition hover:border-spruce/40 hover:text-spruce"
                  >
                    <FileText className="h-3.5 w-3.5 text-spruce" />
                    <span>Read Paper</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={paper.notesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-spruce px-4 py-2 text-xs font-semibold text-white transition hover:bg-spruce/90"
                  >
                    <span>{paper.notesLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
