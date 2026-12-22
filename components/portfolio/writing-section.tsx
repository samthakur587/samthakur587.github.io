"use client";

import { MediumIcon } from "@/components/icons";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function WritingSection() {
  return (
    <section id="writing" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Medium Blog"
          title="Articles, paper notes &"
          highlight="engineering guides"
          subtitle="Writing openly about low-bit quantization, open GPU compilers, vision models, and production LLM systems."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {profile.articles.map((article, idx) => (
            <motion.article
              key={article.url}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`group flex flex-col rounded-3xl border border-line bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-1 hover:border-spruce/35 hover:shadow-xl hover:shadow-spruce/10 ${
                idx === 0 ? "md:col-span-2 lg:col-span-2 bg-gradient-to-tr from-white via-white to-spruce/10" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-wash px-3 py-0.5 font-mono text-[11px] font-medium text-spruce">
                  {article.series}
                </span>
                <span className="font-mono text-xs text-faint">
                  {article.date}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground transition group-hover:text-spruce sm:text-xl">
                <a href={article.url} target="_blank" rel="noreferrer">
                  {article.title}
                </a>
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {article.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-background px-2 py-0.5 font-mono text-[11px] text-faint ring-1 ring-line/80"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-spruce transition group-hover:translate-x-0.5"
                >
                  <span>Read on Medium</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={profile.contact.medium}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-spruce/25 bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-spruce shadow-xs transition hover:bg-spruce hover:text-white"
          >
            <MediumIcon className="h-4 w-4" />
            <span>Follow @samthakur on Medium</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
