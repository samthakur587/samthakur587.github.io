"use client";

import { GitHubIcon, LinkedInIcon, MediumIcon, XIcon } from "@/components/icons";
import { SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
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
    <section
      id="contact"
      className="relative scroll-mt-24 pb-20 pt-28 sm:pt-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together."
          highlight="Let's talk."
          subtitle="Open to conversations on LLM systems, custom GPU compilers, Vision AI, research collaborations, and engineering roles."
        />

        <SlideReveal distance={34}>
          <div className="glass-panel grid gap-10 rounded-[36px] p-7 sm:p-11 md:grid-cols-12">
            {/* Direct details */}
            <div className="flex flex-col justify-between space-y-6 md:col-span-5">
              <div className="space-y-3.5">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="glass-subcard flex items-center gap-4 rounded-[24px] px-5 py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-[#0a0a0a]">
                      {profile.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                  className="glass-subcard flex items-center gap-4 rounded-[24px] px-5 py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-[#0a0a0a]">
                      {profile.contact.phone}
                    </p>
                  </div>
                </a>

                <div className="glass-subcard flex items-center gap-4 rounded-[24px] px-5 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-faint">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[#0a0a0a]">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href={profile.resume}
                  download
                  className="glass-pill inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0a0a0a]"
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
                    className="glass-pill rounded-full p-2.5 text-muted hover:text-[#0a0a0a]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="glass-pill rounded-full p-2.5 text-muted hover:text-[#0a0a0a]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.contact.medium}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Medium"
                    className="glass-pill rounded-full p-2.5 text-muted hover:text-[#0a0a0a]"
                  >
                    <MediumIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.contact.twitter}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    className="glass-pill rounded-full p-2.5 text-muted hover:text-[#0a0a0a]"
                  >
                    <XIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Borderless Glass Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col space-y-3.5 md:col-span-7"
            >
              <div className="grid gap-3.5 sm:grid-cols-2">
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
                className="glass-btn-primary inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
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
          </div>
        </SlideReveal>

        {/* Borderless floating footer */}
        <footer className="mt-20 flex flex-col items-center gap-5 pt-4 text-center">
          <a
            href="#hero"
            aria-label="Back to top"
            className="glass-pill group inline-flex items-center gap-2.5 rounded-full p-1.5 pr-5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt=""
              className="h-9 w-9 rounded-full object-cover object-[center_18%]"
            />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted transition group-hover:text-[#0a0a0a]">
              Back to top
            </span>
            <ArrowUp className="h-3.5 w-3.5 text-[#0a0a0a] transition duration-300 group-hover:-translate-y-0.5" />
          </a>

          <p className="font-mono text-xs text-faint">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </footer>
      </div>
    </section>
  );
}
