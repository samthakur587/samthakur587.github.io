"use client";

import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";
import { motion } from "framer-motion";

export function BeyondSection() {
  return (
    <section
      id="beyond"
      className="relative scroll-mt-20 border-t border-line/70 bg-white/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Beyond Code"
          title="Trails, mountains &"
          highlight="hackathons"
          subtitle="Not really a party person. Give me a game, a trail, a tent — or a hackathon."
        />

        <div className="mx-auto mb-12 flex max-w-4xl flex-wrap justify-center gap-2.5">
          {profile.fun.items.map((item) => (
            <div
              key={item.title}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs shadow-xs"
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span className="font-semibold text-foreground">{item.title}</span>
              <span className="text-faint">· {item.detail}</span>
            </div>
          ))}
        </div>

        <div className="space-y-12">
          {profile.fun.stories.map((story, idx) => (
            <motion.article
              key={story.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="rounded-3xl border border-line bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="max-w-2xl">
                <h3 className="text-xl font-semibold text-foreground">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {story.body}
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {story.photos.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-2xl border border-line bg-background"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="aspect-[16/10] w-full object-cover transition duration-500 hover:scale-[1.03]"
                    />
                    <figcaption className="px-4 py-2.5 font-mono text-xs text-faint">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
