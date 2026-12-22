"use client";

import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

const heroLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Web Design", href: "#web-design" },
  { label: "Papers", href: "#papers" },
  { label: "Medium Blog", href: "#writing" },
  { label: "Open Source", href: "#open-source" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function HeroSection() {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fullText = profile.typewriterLines[lineIndex];
    const delay = deleting ? 32 : 62;

    if (!deleting && displayed === fullText) {
      const pause = window.setTimeout(() => setDeleting(true), 2000);
      return () => window.clearTimeout(pause);
    }

    if (deleting && displayed === "") {
      const next = window.setTimeout(() => {
        setDeleting(false);
        setLineIndex((current) => (current + 1) % profile.typewriterLines.length);
      }, 220);
      return () => window.clearTimeout(next);
    }

    const timer = window.setTimeout(() => {
      setDisplayed(
        deleting
          ? fullText.slice(0, displayed.length - 1)
          : fullText.slice(0, displayed.length + 1)
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayed, deleting, lineIndex]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
    >
      {/* Concentric radar rings inspired by mitchellsparrow.com */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="absolute h-[210px] w-[210px] rounded-full border border-spruce/15" />
        <div className="animate-ring absolute h-[340px] w-[340px] rounded-full border border-sage/25" />
        <div className="absolute h-[490px] w-[490px] rounded-full border border-spruce/10" />
        <div className="animate-ring absolute h-[640px] w-[640px] rounded-full border border-spruce/15 [animation-delay:1.5s]" />
        <div className="absolute h-[820px] w-[820px] rounded-full border border-sage/15" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative z-10"
      >
        <div className="mx-auto h-32 w-32 rounded-full bg-gradient-to-tr from-spruce/25 via-sage/25 to-white p-1 shadow-[0_18px_45px_-18px_rgba(44,105,117,0.45)] sm:h-36 sm:w-36">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-full w-full rounded-full object-cover object-[center_18%]"
          />
        </div>
      </motion.div>

      <div className="relative z-10 mt-7 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="font-mono text-xs font-medium uppercase tracking-[0.35em] text-faint sm:text-sm sm:tracking-[0.45em]"
        >
          {profile.shortRole}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-4 min-h-[1.3em] text-3xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          <span>{displayed}</span>
          <span
            aria-hidden="true"
            className="animate-cursor ml-1 inline-block font-light text-sage"
          >
            |
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base"
        >
          {profile.headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
        >
          {heroLinks.map((item) => (
            <a key={item.href} href={item.href} className="hero-pill">
              {item.label}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.52 }}
          className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {profile.highlights.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-line/80 bg-white/80 px-4 py-3 backdrop-blur-sm"
            >
              <p className="font-mono text-lg font-semibold text-spruce sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] text-faint">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="relative z-10 mt-10 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-faint transition hover:text-spruce"
      >
        <span>Explore</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-sage" />
      </a>
    </section>
  );
}
