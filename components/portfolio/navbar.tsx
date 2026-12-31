"use client";

import { GitHubIcon, LinkedInIcon, MediumIcon, XIcon } from "@/components/icons";
import { LUXURY_EASE } from "@/components/portfolio/luxury-motion";
import { SHADER_MOODS, useShaderMood } from "@/components/portfolio/shader-backdrop";
import { profile } from "@/data/profile";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#writing" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { mood, setMood } = useShaderMood();

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="glass-panel mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="flex shrink-0 items-center gap-0.5 xl:gap-1"
        >
          <a
            href="#hero"
            className="mr-1.5 flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#0a0a0a] transition hover:opacity-75 xl:mr-2"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0a0a0a] text-xs font-bold text-white shadow-[0_6px_18px_-6px_rgba(10,10,14,0.45)]">
              S
            </span>
            <span className="hidden tracking-wide sm:inline">
              {profile.firstName}
            </span>
          </a>

          <a
            href={profile.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full p-1.5 text-muted transition hover:bg-black/[0.06] hover:text-[#0a0a0a] xl:p-2"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full p-1.5 text-muted transition hover:bg-black/[0.06] hover:text-[#0a0a0a] xl:p-2"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.medium}
            target="_blank"
            rel="noreferrer"
            aria-label="Medium"
            className="hidden rounded-full p-1.5 text-muted transition hover:bg-black/[0.06] hover:text-[#0a0a0a] sm:inline-flex lg:hidden xl:inline-flex xl:p-2"
          >
            <MediumIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="X (Twitter)"
            className="hidden rounded-full p-1.5 text-muted transition hover:bg-black/[0.06] hover:text-[#0a0a0a] sm:inline-flex lg:hidden xl:inline-flex xl:p-2"
          >
            <XIcon className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <nav
          className="hidden shrink-0 items-center gap-0.5 rounded-full bg-black/[0.035] px-1.5 py-1 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted transition duration-300 hover:bg-white hover:text-[#0a0a0a] xl:px-3"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="flex shrink-0 items-center gap-1.5 xl:gap-2"
        >
          {/* Minimalist Light Surface Switcher */}
          <div
            className="hidden items-center gap-1 rounded-full bg-black/[0.045] px-2 py-1 sm:flex"
            role="group"
            aria-label="Surface tone"
          >
            {SHADER_MOODS.map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMood(key)}
                title={`${item.label} tone`}
                aria-label={`${item.label} tone`}
                className="relative flex h-5 w-5 items-center justify-center rounded-full"
              >
                {mood === key && (
                  <motion.span
                    layoutId="activeShaderMood"
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full bg-[#0a0a0a]/12"
                  />
                )}
                <span
                  className={`relative h-3 w-3 rounded-full bg-gradient-to-tr ${item.swatch} shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition duration-300 ${
                    mood === key ? "scale-105 opacity-100" : "opacity-65 hover:opacity-100"
                  }`}
                />
              </button>
            ))}
          </div>

          <a
            href={profile.resume}
            download
            className="glass-pill inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium text-[#0a0a0a] xl:px-3.5"
          >
            <Download className="h-3.5 w-3.5 text-[#0a0a0a]" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="glass-btn-primary hidden items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold sm:inline-flex xl:px-4"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Get In Touch</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex rounded-full p-2 text-muted transition hover:bg-black/[0.06] hover:text-[#0a0a0a] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="glass-panel mx-auto mt-2.5 max-w-7xl rounded-[28px] px-5 py-5 lg:hidden"
          >
            <div className="flex flex-wrap items-center gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    setOpen(false);
                    const id = item.href.slice(1);
                    const jump = () => {
                      const target = document.getElementById(id);
                      if (!target) return;
                      const top =
                        window.scrollY + target.getBoundingClientRect().top;
                      window.scrollTo({ top, behavior: "instant" });
                      window.history.replaceState(null, "", item.href);
                    };
                    window.setTimeout(jump, 80);
                    window.setTimeout(jump, 480);
                  }}
                  className="glass-pill rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0a0a0a]"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 pt-2 sm:hidden">
              <span className="font-mono text-[11px] uppercase tracking-wider text-faint">
                Tone:
              </span>
              {SHADER_MOODS.map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMood(key)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${
                    mood === key
                      ? "bg-[#0a0a0a] font-semibold text-white"
                      : "bg-black/[0.05] text-muted hover:text-[#0a0a0a]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
