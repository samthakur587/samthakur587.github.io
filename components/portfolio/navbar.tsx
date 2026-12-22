"use client";

import { GitHubIcon, LinkedInIcon, MediumIcon, XIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { Download, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Papers", href: "#papers" },
  { label: "Blog", href: "#writing" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-1.5"
        >
          <a
            href="#hero"
            className="mr-2 flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground transition hover:text-spruce"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-spruce text-xs font-bold text-white">
              S
            </span>
            <span className="hidden sm:inline">{profile.firstName}</span>
          </a>

          <a
            href={profile.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full p-2 text-faint transition hover:bg-wash hover:text-spruce"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full p-2 text-faint transition hover:bg-wash hover:text-spruce"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.medium}
            target="_blank"
            rel="noreferrer"
            aria-label="Medium"
            className="rounded-full p-2 text-faint transition hover:bg-wash hover:text-spruce"
          >
            <MediumIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="X (Twitter)"
            className="rounded-full p-2 text-faint transition hover:bg-wash hover:text-spruce"
          >
            <XIcon className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-faint transition hover:bg-white hover:text-spruce"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2"
        >
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:border-spruce/40 hover:text-spruce"
          >
            <Download className="h-3.5 w-3.5 text-spruce" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-spruce px-3.5 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-spruce/90 sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Get In Touch</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex rounded-full p-2 text-muted transition hover:bg-wash hover:text-spruce lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white/95 px-5 py-4 backdrop-blur-md lg:hidden">
          <div className="flex flex-wrap gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-full border border-line bg-background px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-muted transition hover:border-spruce/40 hover:text-spruce"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
