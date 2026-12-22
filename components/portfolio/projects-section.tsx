"use client";

import { GitHubIcon } from "@/components/icons";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Globe,
  Sparkles,
  Star,
} from "lucide-react";
import { useState } from "react";

const categories = ["All", "GPU & Compilers", "LLM & Vision"] as const;

type Category = (typeof categories)[number];

const languageDot: Record<string, string> = {
  "C++": "bg-spruce",
  Python: "bg-sage",
};

export function ProjectsSection() {
  const featured = profile.projects.filter((p) => p.featured);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const currentSpotlight = featured[spotlightIndex];
  const filteredProjects =
    activeCategory === "All"
      ? profile.projects
      : profile.projects.filter((p) => p.category === activeCategory);

  function prevSpotlight() {
    setSpotlightIndex((i) => (i - 1 + featured.length) % featured.length);
  }

  function nextSpotlight() {
    setSpotlightIndex((i) => (i + 1) % featured.length);
  }

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-28"
    >
      {/* Signature angled spruce backdrop band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[20%] -z-10 h-[440px] w-full -skew-y-6 bg-spruce/[0.07]"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Flagship systems &"
          highlight="engineering builds"
          subtitle="Only the high-impact work — mobile LLM inference engines, custom PyTorch RISC-V GPU backends, shader compilers, distributed training, and interactive web design."
        />

        {/* Featured Spotlight Carousel */}
        <div className="mb-14 rounded-3xl border border-spruce/20 bg-white p-6 shadow-lg shadow-spruce/[0.06] sm:p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-spruce px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                Flagship {spotlightIndex + 1} / {featured.length}
              </span>
              <span className="font-mono text-xs text-faint">
                {currentSpotlight.category} · {currentSpotlight.year}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSpotlight}
                aria-label="Previous featured project"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-background text-muted transition hover:border-spruce/40 hover:text-spruce"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSpotlight}
                aria-label="Next featured project"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-background text-muted transition hover:border-spruce/40 hover:text-spruce"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSpotlight.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-6 grid items-center gap-8 md:grid-cols-12"
            >
              <div className="md:col-span-8">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  <span className="underline decoration-spruce/45 decoration-[3px] underline-offset-4">
                    {currentSpotlight.name}
                  </span>
                </h3>
                <p className="mt-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-sage">
                  {currentSpotlight.subtitle}
                </p>
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                  {currentSpotlight.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {currentSpotlight.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-spruce/15 bg-wash px-3 py-1 font-mono text-xs text-spruce"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-line bg-gradient-to-tr from-background to-wash/80 p-5 md:col-span-4">
                <div className="flex items-center justify-between font-mono text-xs text-faint">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        languageDot[currentSpotlight.language] ?? "bg-spruce"
                      }`}
                    />
                    {currentSpotlight.language}
                  </span>
                  {currentSpotlight.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-spruce">
                      <Star className="h-3.5 w-3.5 fill-sage text-sage" />
                      {currentSpotlight.stars}
                    </span>
                  )}
                </div>

                <a
                  href={currentSpotlight.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-spruce px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-spruce/90"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {currentSpotlight.docsUrl && (
                  <a
                    href={currentSpotlight.docsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-spruce/25 bg-white px-4 py-2.5 text-xs font-semibold text-spruce transition hover:bg-wash"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read Documentation</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <div className="mt-1 flex justify-center gap-1.5 pt-2">
                  {featured.map((item, i) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSpotlightIndex(i)}
                      aria-label={`View flagship project ${item.name}`}
                      className={`h-2 rounded-full transition-all ${
                        i === spotlightIndex
                          ? "w-7 bg-spruce"
                          : "w-2 bg-spruce/25 hover:bg-spruce/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? profile.projects.length
                  : profile.projects.filter((p) => p.category === cat).length;
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 font-mono text-xs transition ${
                    active
                      ? "bg-spruce font-medium text-white shadow-sm"
                      : "border border-line bg-white text-muted hover:border-spruce/40 hover:text-spruce"
                  }`}
                >
                  {cat} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          <a
            href={`${profile.contact.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-spruce transition hover:underline"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Explore more on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Curated Systems & AI Project Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.name}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
              className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-1 hover:border-spruce/35 hover:shadow-lg hover:shadow-spruce/10"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-sage">
                    {project.category}
                  </span>
                  <h4 className="mt-1 text-base font-semibold text-foreground transition group-hover:text-spruce">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  </h4>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-faint">
                  {project.year}
                </span>
              </div>

              <p className="mt-1 text-xs font-medium text-faint">
                {project.subtitle}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-background px-2 py-0.5 font-mono text-[11px] text-muted ring-1 ring-line/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3 font-mono text-xs text-faint">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      languageDot[project.language] ?? "bg-spruce"
                    }`}
                  />
                  {project.language}
                </span>

                <div className="flex items-center gap-3">
                  {project.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-spruce">
                      <Star className="h-3 w-3 fill-sage text-sage" />
                      {project.stars}
                    </span>
                  )}
                  {project.docsUrl && (
                    <a
                      href={project.docsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-spruce hover:underline"
                    >
                      Docs
                    </a>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-spruce hover:underline"
                  >
                    Code ↗
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Dedicated Web Design Showcase */}
        <div id="web-design" className="mt-20 scroll-mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.3em] text-spruce">
                <Sparkles className="h-3.5 w-3.5 text-sage" />
                <span>Web Design</span>
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Websites & interactive experiences{" "}
                <span className="underline decoration-spruce/45 decoration-[3px] underline-offset-4">
                  I&apos;ve designed
                </span>
              </h3>
            </div>
            <p className="max-w-md text-sm text-muted">
              From real-time Three.js 3D product storefronts to clean motion-driven portfolios.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {profile.webDesigns.map((site, idx) => (
              <motion.article
                key={site.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-spruce/20 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-spruce/45 hover:shadow-xl hover:shadow-spruce/12"
              >
                {/* Browser-framed actual webpage thumbnail */}
                <a
                  href={site.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${site.name} live website`}
                  className="block border-b border-line bg-background/80"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-line/80 bg-white/90 px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-line" />
                      <span className="h-2.5 w-2.5 rounded-full bg-line" />
                      <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    </div>
                    <span className="truncate rounded-full border border-line bg-background px-3 py-0.5 font-mono text-[11px] text-faint">
                      {site.domainLabel}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-spruce" />
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={site.thumbnail}
                      alt={`${site.name} webpage preview`}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-medium text-spruce opacity-0 shadow-md backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                      <span>Open Live Site</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </a>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-wash px-3 py-1 font-mono text-[11px] font-medium text-spruce">
                      <Globe className="h-3 w-3" />
                      {site.accent}
                    </span>
                    <span className="font-mono text-xs text-faint">{site.year}</span>
                  </div>

                  <h4 className="mt-4 text-xl font-semibold text-foreground transition group-hover:text-spruce sm:text-2xl">
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5"
                    >
                      <span>{site.name}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  </h4>

                  <p className="mt-1 font-mono text-xs text-sage">{site.subtitle}</p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {site.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {site.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-background px-2.5 py-0.5 font-mono text-[11px] text-muted ring-1 ring-line"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line/80 pt-4">
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-spruce px-4 py-2 text-xs font-semibold text-white transition hover:bg-spruce/90"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    {site.codeUrl && (
                      <a
                        href={site.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2 text-xs font-semibold text-foreground transition hover:border-spruce/40 hover:text-spruce"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
