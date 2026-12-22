"use client";

import { SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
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
    <section id="about" className="relative scroll-mt-24 py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="About" />

        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* Editorial borderless glass narrative */}
          <SlideReveal direction="left" distance={36} className="lg:col-span-7">
            <div className="glass-panel rounded-[34px] p-8 sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-black/[0.045] px-4 py-1.5 font-mono text-xs font-medium text-[#0a0a0a]">
                <MapPin className="h-3.5 w-3.5 text-[#0a0a0a]" />
                <span>{profile.location}</span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#0a0a0a] sm:text-3xl md:text-4xl">
                Here is a{" "}
                <span className="font-light text-black/45">little</span>{" "}
                background
              </h3>

              <div className="mt-6 space-y-4 text-sm leading-7 text-muted sm:text-base sm:leading-relaxed">
                <p>{profile.summary}</p>
                <p>{profile.extra}</p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="glass-subcard rounded-[24px] p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0a0a0a]">
                    <GraduationCap className="h-4 w-4 text-[#0a0a0a]" />
                    <span>Education</span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-[#0a0a0a]">
                    {profile.education.degree}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {profile.education.school}
                  </p>
                  <p className="mt-1 font-mono text-xs text-faint">
                    {profile.education.years}
                  </p>
                </div>

                <div className="glass-subcard rounded-[24px] p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0a0a0a]">
                    <Cpu className="h-4 w-4 text-[#0a0a0a]" />
                    <span>Current Role</span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-[#0a0a0a]">
                    Design Engineer
                  </p>
                  <p className="mt-1 text-xs text-muted">C-DAC Bangalore</p>
                  <p className="mt-1 font-mono text-xs text-faint">
                    Custom GPU Stack & Edge SLMs
                  </p>
                </div>
              </div>
            </div>
          </SlideReveal>

          {/* Hardware-to-AI architecture & focus glass panels */}
          <SlideReveal
            direction="right"
            distance={36}
            delay={0.08}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="glass-panel rounded-[34px] p-7 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0a0a0a]">
                <Layers className="h-4 w-4 text-[#0a0a0a]" />
                <span>Hardware → AI Stack</span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-muted">
                Where I spend most of my engineering time — bridging high-level
                models down to custom accelerators.
              </p>

              <div className="mt-5 space-y-3">
                {stackLayers.map((item) => (
                  <div
                    key={item.layer}
                    className="glass-subcard rounded-[22px] px-4 py-4"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a0a0a]">
                      {item.layer}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-[34px] p-7 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0a0a0a]">
                <Sparkles className="h-4 w-4 text-[#0a0a0a]" />
                <span>Current Focus</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a0a0a]" />
                  <span>
                    Distributed training & low-bit quantization for 1B–7B SLMs
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/45" />
                  <span>
                    Custom RISC-V GPU compiler/runtime with OpenCL & POCL
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a0a0a]" />
                  <span>
                    Mobile-first C++17 LLM inference engines & web experiences
                  </span>
                </li>
              </ul>
            </div>
          </SlideReveal>
        </div>
      </div>
    </section>
  );
}
