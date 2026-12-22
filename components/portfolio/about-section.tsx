"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="About" />

        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5"
          >
            <div className="relative mx-auto max-w-sm md:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-gradient-to-tr from-spruce/20 to-sage/20"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/my_photos/IMG20240330090036.jpg"
                alt="Samunder Singh in Tawang, India"
                className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-lg ring-1 ring-line"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/60 bg-white/90 px-4 py-2.5 backdrop-blur-md">
                <p className="flex items-center gap-1.5 font-mono text-xs font-medium text-spruce">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{profile.location}</span>
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="space-y-6 md:col-span-7"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl">
              Here is a{" "}
              <span className="underline decoration-spruce/50 decoration-[3px] underline-offset-4">
                little
              </span>{" "}
              background
            </h3>

            <div className="space-y-4 text-sm leading-7 text-muted sm:text-base sm:leading-relaxed">
              <p>{profile.summary}</p>
              <p>{profile.extra}</p>
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-white p-5 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-spruce">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-foreground">
                  {profile.education.degree}
                </p>
                <p className="mt-1 text-xs text-muted">{profile.education.school}</p>
                <p className="mt-1 font-mono text-xs text-faint">
                  {profile.education.years}
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-gradient-to-tr from-white via-white to-spruce/10 p-5 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-spruce">
                  <Sparkles className="h-4 w-4" />
                  <span>Current Focus</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted">
                  <li>• Distributed training & quantization for 1B–7B SLMs</li>
                  <li>• Custom RISC-V GPU compiler/runtime (OpenCL & POCL)</li>
                  <li>• Mobile-first LLM inference engines & PyTorch backends</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
