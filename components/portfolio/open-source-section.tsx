"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { ArrowUpRight, GitPullRequest, Quote } from "lucide-react";

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="relative scroll-mt-20 border-t border-line/70 bg-white/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Open Source"
          title="Contributing to"
          highlight="ML frameworks & compilers"
          subtitle="Shipping cross-framework operators, OpenVINO backend support, and universal shader IR passes."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {profile.openSource.map((item, idx) => (
            <motion.article
              key={item.org}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col rounded-3xl border border-line bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-spruce/35 hover:shadow-lg hover:shadow-spruce/10"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-wash px-3 py-1 font-mono text-xs font-semibold text-spruce">
                  <GitPullRequest className="h-3.5 w-3.5" />
                  {item.metric}
                </span>
                <span className="font-mono text-[11px] text-faint">
                  {item.period}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-foreground transition group-hover:text-spruce">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5"
                >
                  <span>{item.org}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-65 transition group-hover:opacity-100" />
                </a>
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Endorsement / Recommendation */}
        {profile.recommendations.map((rec) => (
          <motion.blockquote
            key={rec.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mt-12 max-w-4xl rounded-3xl border border-spruce/20 bg-gradient-to-tr from-white via-white to-spruce/10 p-7 shadow-sm sm:p-9"
          >
            <Quote className="h-8 w-8 text-sage/70" />
            <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
              &ldquo;{rec.quote}&rdquo;
            </p>
            <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line/80 pt-4">
              <div>
                <a
                  href={rec.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-spruce hover:underline"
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
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
