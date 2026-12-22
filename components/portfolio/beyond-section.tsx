"use client";

import { ParallaxGlide, SlideReveal } from "@/components/portfolio/luxury-motion";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { profile } from "@/data/profile";

export function BeyondSection() {
  return (
    <section id="beyond" className="relative scroll-mt-24 py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Beyond Code"
          title="Trails, mountains &"
          highlight="hackathons"
          subtitle="Not really a party person. Give me a game, a trail, a tent — or a hackathon."
        />

        <SlideReveal distance={22}>
          <div className="mx-auto mb-14 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {profile.fun.items.map((item) => (
              <div
                key={item.title}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"
              >
                <span aria-hidden="true">{item.emoji}</span>
                <span className="font-semibold text-[#0a0a0a]">{item.title}</span>
                <span className="text-faint">· {item.detail}</span>
              </div>
            ))}
          </div>
        </SlideReveal>

        <div className="space-y-12">
          {profile.fun.stories.map((story, idx) => (
            <SlideReveal
              key={story.title}
              direction={idx % 2 === 0 ? "left" : "right"}
              distance={34}
              delay={idx * 0.08}
            >
              <article className="glass-panel rounded-[36px] p-7 sm:p-10">
                <div className="max-w-2xl">
                  <h3 className="text-xl font-semibold text-[#0a0a0a] sm:text-2xl">
                    {story.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {story.body}
                  </p>
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {story.photos.map((photo, pIdx) => (
                    <ParallaxGlide key={photo.src} offset={pIdx === 0 ? 10 : 18}>
                      <figure className="glass-subcard overflow-hidden rounded-[26px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="aspect-[16/10] w-full object-cover transition duration-700 ease-out hover:scale-[1.04]"
                        />
                        <figcaption className="px-5 py-3.5 font-mono text-xs text-muted">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    </ParallaxGlide>
                  ))}
                </div>
              </article>
            </SlideReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
