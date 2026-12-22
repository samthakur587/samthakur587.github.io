"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";
import { Cpu, GraduationCap, Layers, MapPin, Sparkles } from "lucide-react";

const stackLayers = [
  {
    layer: "01 · Models & Edge AI",
    detail: "1B–7B SLMs, Quantization, YOLOv8, DETR, CLIP",
  },
  {
    layer: "02 · Frameworks & Runtimes",
    detail: "PyTorch, Out-of-Tree Backends, TensorRT, torch.compile, C++17",
  },
  {
    layer: "03 · Compilers & Silicon",
    detail: "OpenCL Kernels, POCL, RISC-V GPGPU, CUDA & Slang Shaders",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="About" />

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-line bg-white p-7 shadow-xs sm:p-9 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-wash px-3.5 py-1 font-mono text-xs font-medium text-spruce">
              <MapPin className="h-3.5 w-3.5" />
              <span>{profile.location}</span>
            </div>

            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl">
              Here is a{" "}
              <span className="underline decoration-spruce/50 decoration-[3px] underline-offset-4">
                little
              </span>{" "}
              background
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-7 text-muted sm:text-base sm:leading-relaxed">
              <p>{profile.summary}</p>
              <p>{profile.extra}</p>
            </div>

            <div className="mt-7 grid gap-4 border-t border-line/80 pt-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-background/70 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-spruce">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {profile.education.degree}
                </p>
                <p className="mt-1 text-xs text-muted">{profile.education.school}</p>
                <p className="mt-1 font-mono text-xs text-faint">
                  {profile.education.years}
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-background/70 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-spruce">
                  <Cpu className="h-4 w-4" />
                  <span>Current Role</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  Design Engineer
                </p>
                <p className="mt-1 text-xs text-muted">C-DAC Bangalore</p>
                <p className="mt-1 font-mono text-xs text-faint">
                  Custom GPU Stack & Edge SLMs
                </p>
              </div>
            </div>
          </motion.div>

          {/* Hardware-to-AI architecture & focus panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="rounded-3xl border border-spruce/20 bg-gradient-to-tr from-white via-white to-spruce/10 p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-spruce">
                <Layers className="h-4 w-4" />
                <span>Hardware → AI Stack</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Where I spend most of my engineering time — bridging high-level models down to custom accelerators.
              </p>

              <div className="mt-5 space-y-3">
                {stackLayers.map((item) => (
                  <div
                    key={item.layer}
                    className="rounded-2xl border border-line bg-white/95 px-4 py-3.5"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-spruce">
                      {item.layer}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-spruce">
                <Sparkles className="h-4 w-4" />
                <span>Current Focus</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                  <span>Distributed training & low-bit quantization for 1B–7B SLMs</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                  <span>Custom RISC-V GPU compiler/runtime with OpenCL & POCL</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                  <span>Mobile-first C++17 LLM inference engines & web experiences</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
