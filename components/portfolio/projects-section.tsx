"use client";

import { GitHubIcon } from "@/components/icons";
import {
  LUXURY_EASE,
  ParallaxGlide,
  SlideReveal,
} from "@/components/portfolio/luxury-motion";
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

export function ProjectsSection() {
  const featured = profile.projects.filter((p) => p.featured);
  const [[spotlightIndex, slideDirection], setSpotlight] = useState<[number, number]>([0, 1]);
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const currentSpotlight = featured[spotlightIndex];
  const filteredProjects =
    activeCategory === "All"
      ? profile.projects
      : profile.projects.filter((p) => p.category === activeCategory);

  function prevSpotlight() {
    setSpotlight(([i]) => [(i - 1 + featured.length) % featured.length, -1]);
  }

  function nextSpotlight() {
    setSpotlight(([i]) => [(i + 1) % featured.length, 1]);
  }

  function jumpSpotlight(target: number) {
    setSpotlight(([i]) => [target, target >= i ? 1 : -1]);
  }

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden py-28 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Flagship systems &"
          highlight="engineering builds"
          subtitle="Only the high-impact work — mobile LLM inference engines, custom PyTorch RISC-V GPU backends, shader compilers, distributed training, and interactive web design."
        />

        {/* Featured Spotlight Carousel with luxury horizontal slide */}
        <SlideReveal distance={34} className="mb-16">
          <div className="glass-panel overflow-hidden rounded-[36px] p-7 sm:p-10 md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
              <div className="flex items-center gap-3.5">
                <span className="glass-btn-primary rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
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
                  className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0a0a0a]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSpotlight}
                  aria-label="Next featured project"
                  className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0a0a0a]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.div
                key={currentSpotlight.name}
                custom={slideDirection}
                initial={{ opacity: 0, x: slideDirection * 48 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slideDirection * -48 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="mt-2 grid items-center gap-8 md:grid-cols-12"
              >
                <div className="md:col-span-8">
                  <h3 className="text-2xl font-semibold tracking-tight text-[#0a0a0a] sm:text-3xl md:text-4xl">
                    {currentSpotlight.name}
                  </h3>
                  <p className="mt-2.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-faint">
                    {currentSpotlight.subtitle}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
                    {currentSpotlight.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {currentSpotlight.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-black/[0.05] px-3.5 py-1 font-mono text-xs font-medium text-[#0a0a0a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="glass-subcard flex flex-col gap-3.5 rounded-[28px] p-6 md:col-span-4">
                  <div className="flex items-center justify-between font-mono text-xs text-faint">
                    <span className="inline-flex items-center gap-2 font-medium text-[#0a0a0a]">
                      <span className="h-2 w-2 rounded-full bg-[#0a0a0a]" />
                      {currentSpotlight.language}
                    </span>
                    {currentSpotlight.stars > 0 && (
                      <span className="inline-flex items-center gap-1 font-medium text-[#0a0a0a]">
                        <Star className="h-3.5 w-3.5 fill-[#0a0a0a] text-[#0a0a0a]" />
                        {currentSpotlight.stars}
                      </span>
                    )}
                  </div>

                  <a
                    href={currentSpotlight.url}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-btn-primary inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold"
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
                      className="glass-pill inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-medium text-[#0a0a0a]"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#0a0a0a]" />
                      <span>Read Documentation</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <div className="mt-1 flex justify-center gap-2 pt-2">
                    {featured.map((item, i) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => jumpSpotlight(i)}
                        aria-label={`View flagship project ${item.name}`}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          i === spotlightIndex
                            ? "w-8 bg-[#0a0a0a]"
                            : "w-2 bg-black/15 hover:bg-black/40"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SlideReveal>

        {/* Category Filter Tabs with smooth sliding indicator */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="glass-pill inline-flex flex-wrap gap-1 rounded-full p-1.5">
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
                  className={`relative rounded-full px-4 py-2 font-mono text-xs transition duration-300 ${
                    active
                      ? "font-semibold text-white"
                      : "text-muted hover:text-[#0a0a0a]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#0a0a0a] shadow-[0_8px_20px_-8px_rgba(10,10,14,0.35)]"
                    />
                  )}
                  <span className="relative z-10">
                    {cat} <span className="opacity-70">({count})</span>
                  </span>
                </button>
              );
            })}
          </div>

          <a
            href={`${profile.contact.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#0a0a0a] transition duration-300 hover:opacity-65"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Explore more on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Curated Systems & AI Project Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.name}
              layout
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.75,
                delay: Math.min(idx * 0.06, 0.28),
                ease: LUXURY_EASE,
              }}
              className="glass-card group flex flex-col rounded-[30px] p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                    {project.category}
                  </span>
                  <h4 className="mt-1.5 text-base font-semibold text-[#0a0a0a] sm:text-lg">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-black/45 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
                    </a>
                  </h4>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-faint">
                  {project.year}
                </span>
              </div>

              <p className="mt-1.5 text-xs font-medium text-faint">
                {project.subtitle}
              </p>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/[0.045] px-2.5 py-0.5 font-mono text-[11px] text-[#0a0a0a]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between pt-2 font-mono text-xs text-faint">
                <span className="inline-flex items-center gap-2 font-medium text-[#0a0a0a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a]" />
                  {project.language}
                </span>

                <div className="flex items-center gap-3.5">
                  {project.stars > 0 && (
                    <span className="inline-flex items-center gap-1 font-medium text-[#0a0a0a]">
                      <Star className="h-3 w-3 fill-[#0a0a0a] text-[#0a0a0a]" />
                      {project.stars}
                    </span>
                  )}
                  {project.docsUrl && (
                    <a
                      href={project.docsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-muted transition hover:text-[#0a0a0a]"
                    >
                      Docs
                    </a>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#0a0a0a] transition hover:opacity-65"
                  >
                    Code ↗
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Dedicated Web Design Showcase — borderless floating alabaster frames */}
        <div id="web-design" className="mt-24 scroll-mt-28">
          <SlideReveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.32em] text-[#0a0a0a]">
                <Sparkles className="h-3.5 w-3.5 text-[#0a0a0a]" />
                <span>Web Design</span>
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#0a0a0a] sm:text-3xl md:text-4xl">
                Websites & interactive experiences{" "}
                <span className="font-light text-black/45">
                  I&apos;ve designed
                </span>
              </h3>
            </div>
            <p className="max-w-md text-sm text-muted">
              From real-time Three.js 3D product storefronts to luxury editorial
              motion studios.
            </p>
          </SlideReveal>

          <div className="grid gap-8 md:grid-cols-2">
            {profile.webDesigns.map((site, idx) => (
              <ParallaxGlide key={site.name} offset={idx === 0 ? 14 : 26}>
                <SlideReveal
                  direction={idx === 0 ? "left" : "right"}
                  distance={34}
                  delay={idx * 0.1}
                >
                  <article className="glass-card group flex flex-col overflow-hidden rounded-[34px]">
                    {/* Borderless soft-curved showcase preview */}
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${site.name} live website`}
                      className="block p-3.5 pb-0"
                    >
                      <div className="overflow-hidden rounded-[26px] bg-black/[0.04]">
                        <div className="flex items-center justify-between gap-3 bg-white/80 px-4 py-2.5 backdrop-blur-md">
                          <div
                            className="flex items-center gap-1.5"
                            aria-hidden="true"
                          >
                            <span className="h-2 w-2 rounded-full bg-black/25" />
                            <span className="h-2 w-2 rounded-full bg-black/15" />
                            <span className="h-2 w-2 rounded-full bg-black/10" />
                          </div>
                          <span className="truncate rounded-full bg-black/[0.045] px-3.5 py-0.5 font-mono text-[11px] text-muted">
                            {site.domainLabel}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-black/45 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
                        </div>

                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={site.thumbnail}
                            alt={`${site.name} webpage preview`}
                            className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                          <span className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0a0a0a] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white opacity-0 shadow-xl transition duration-500 group-hover:opacity-100">
                            <span>Open Live Site</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </a>

                    <div className="flex flex-1 flex-col p-7 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.05] px-3.5 py-1 font-mono text-[11px] font-medium text-[#0a0a0a]">
                          <Globe className="h-3 w-3" />
                          {site.accent}
                        </span>
                        <span className="font-mono text-xs text-faint">
                          {site.year}
                        </span>
                      </div>

                      <h4 className="mt-4 text-xl font-semibold text-[#0a0a0a] sm:text-2xl">
                        <a
                          href={site.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5"
                        >
                          <span>{site.name}</span>
                          <ArrowUpRight className="h-4 w-4 text-black/45 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
                        </a>
                      </h4>

                      <p className="mt-1 font-mono text-xs text-faint">
                        {site.subtitle}
                      </p>

                      <p className="mt-3.5 flex-1 text-sm leading-relaxed text-muted">
                        {site.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {site.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-black/[0.045] px-3 py-0.5 font-mono text-[11px] text-[#0a0a0a]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={site.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="glass-btn-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold"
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
                            className="glass-pill inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium text-[#0a0a0a]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>Source Code</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </SlideReveal>
              </ParallaxGlide>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
