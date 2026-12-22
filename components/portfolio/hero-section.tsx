"use client";

import { LUXURY_EASE } from "@/components/portfolio/luxury-motion";
import { profile } from "@/data/profile";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
  });
  const contentY = useTransform(smoothProgress, [0, 1], [0, -72]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.25]);

  useEffect(() => {
    const fullText = profile.typewriterLines[lineIndex];
    const delay = deleting ? 30 : 58;

    if (!deleting && displayed === fullText) {
      const pause = window.setTimeout(() => setDeleting(true), 2100);
      return () => window.clearTimeout(pause);
    }

    if (deleting && displayed === "") {
      const next = window.setTimeout(() => {
        setDeleting(false);
        setLineIndex((current) => (current + 1) % profile.typewriterLines.length);
      }, 240);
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
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex w-full max-w-4xl flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
        >
          <div className="mx-auto h-32 w-32 rounded-full bg-white p-2 shadow-[0_24px_60px_-20px_rgba(10,10,14,0.16),0_4px_16px_-6px_rgba(10,10,14,0.06)] sm:h-36 sm:w-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-full w-full rounded-full object-cover object-[center_18%]"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
          className="glass-pill mt-8 inline-block rounded-full px-5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.34em] text-[#0a0a0a] sm:text-xs sm:tracking-[0.4em]"
        >
          {profile.shortRole}
        </motion.p>

        <div className="mt-6 overflow-hidden pb-1">
          <motion.h1
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{ duration: 0.95, delay: 0.2, ease: LUXURY_EASE }}
            className="min-h-[1.25em] text-4xl font-semibold tracking-tight text-[#0a0a0a] sm:text-5xl lg:text-6xl"
          >
            <span>{displayed}</span>
            <span
              aria-hidden="true"
              className="animate-cursor ml-1 inline-block font-extralight text-black/35"
            >
              |
            </span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: LUXURY_EASE }}
          className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base"
        >
          {profile.headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: LUXURY_EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          {heroLinks.map((item) => (
            <a key={item.href} href={item.href} className="hero-pill">
              {item.label}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.5, ease: LUXURY_EASE }}
          className="mx-auto mt-12 grid w-full max-w-2xl grid-cols-2 gap-3.5 sm:grid-cols-4"
        >
          {profile.highlights.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-[26px] px-4 py-4"
            >
              <p className="font-mono text-lg font-semibold tracking-tight text-[#0a0a0a] sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] text-muted">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.65, ease: LUXURY_EASE }}
        className="relative z-10 mt-12 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-faint transition duration-300 hover:text-[#0a0a0a]"
      >
        <span>Explore</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#0a0a0a]" />
      </motion.a>
    </section>
  );
}
