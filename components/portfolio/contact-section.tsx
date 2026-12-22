"use client";

import { GitHubIcon, LinkedInIcon, MediumIcon, XIcon } from "@/components/icons";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import {
  ArrowUp,
  Check,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { type FormEvent, useState } from "react";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio inquiry from ${name.trim() || "visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Hi Samunder,\n\n${message.trim()}\n\n— ${name.trim() || "Visitor"}${
        email.trim() ? ` (${email.trim()})` : ""
      }`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section id="contact" className="relative scroll-mt-20 pb-16 pt-24 sm:pt-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together."
          highlight="Let's talk."
          subtitle="Open to conversations on LLM systems, custom GPU compilers, Vision AI, research collaborations, and engineering roles."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid gap-10 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-10 md:grid-cols-12"
        >
          {/* Direct details */}
          <div className="flex flex-col justify-between space-y-6 md:col-span-5">
            <div className="space-y-4">
              <a
                href={`mailto:${profile.contact.email}`}
                className="flex items-center gap-3.5 rounded-2xl border border-line bg-background/70 px-4 py-3.5 transition hover:border-spruce/35 hover:bg-wash/60"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spruce/10 text-spruce">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-foreground">
                    {profile.contact.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3.5 rounded-2xl border border-line bg-background/70 px-4 py-3.5 transition hover:border-spruce/35 hover:bg-wash/60"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spruce/10 text-spruce">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {profile.contact.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-background/70 px-4 py-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spruce/10 text-spruce">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                    Location
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <a
                href={profile.resume}
                download
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-spruce/30 bg-wash px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-spruce transition hover:bg-spruce hover:text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>

              <div className="flex items-center justify-center gap-2 pt-1 md:justify-start">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-full border border-line p-2.5 text-muted transition hover:border-spruce/40 hover:bg-wash hover:text-spruce"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-line p-2.5 text-muted transition hover:border-spruce/40 hover:bg-wash hover:text-spruce"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.contact.medium}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Medium"
                  className="rounded-full border border-line p-2.5 text-muted transition hover:border-spruce/40 hover:bg-wash hover:text-spruce"
                >
                  <MediumIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.contact.twitter}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="rounded-full border border-line p-2.5 text-muted transition hover:border-spruce/40 hover:bg-wash hover:text-spruce"
                >
                  <XIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form (mitchellsparrow.com style) */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col space-y-3 md:col-span-7"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                required
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="contact-input"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="contact-input"
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="contact-input"
            />

            <textarea
              name="message"
              required
              rows={5}
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="contact-input resize-none"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sage px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-spruce"
            >
              {submitted ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Opening your mail client...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Footer with Mitchell-inspired circular avatar back-to-top anchor */}
        <footer className="mt-16 flex flex-col items-center gap-4 border-t border-line pt-10 text-center">
          <a
            href="#hero"
            aria-label="Back to top"
            className="group relative inline-flex items-center gap-2 rounded-full border border-line bg-white p-1.5 pr-4 shadow-xs transition hover:border-spruce/40 hover:shadow-md"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt=""
              className="h-9 w-9 rounded-full object-cover object-[center_18%] grayscale transition group-hover:grayscale-0"
            />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint group-hover:text-spruce">
              Back to top
            </span>
            <ArrowUp className="h-3.5 w-3.5 text-sage transition group-hover:-translate-y-0.5 group-hover:text-spruce" />
          </a>

          <p className="font-mono text-xs text-faint">
            © {new Date().getFullYear()} {profile.name} · Built with Next.js & Tailwind CSS
          </p>
        </footer>
      </div>
    </section>
  );
}
