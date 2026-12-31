"use client";

import { LUXURY_EASE } from "@/components/portfolio/luxury-motion";
import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
  compact?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  compact = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={
        compact
          ? "mx-auto max-w-3xl text-center"
          : "mx-auto mb-5 max-w-3xl text-center md:mb-6"
      }
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.75, ease: LUXURY_EASE },
          },
        }}
        className="glass-pill inline-flex items-center gap-2.5 rounded-full px-5 py-1.5"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a]" />
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.38em] text-[#0a0a0a] sm:text-xs">
          {eyebrow}
        </h2>
      </motion.div>

      {title && (
        <div className={compact ? "mt-2 overflow-hidden" : "mt-6 overflow-hidden pb-1"}>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: "100%" },
              visible: {
                opacity: 1,
                y: "0%",
                transition: { duration: 0.9, delay: 0.08, ease: LUXURY_EASE },
              },
            }}
            className={
              compact
                ? "text-lg font-semibold tracking-tight text-[#0a0a0a] sm:text-2xl"
                : "text-2xl font-semibold tracking-tight text-[#0a0a0a] sm:text-3xl"
            }
          >
            {title}{" "}
            {highlight && (
              <span className="font-light text-black/45">{highlight}</span>
            )}
          </motion.p>
        </div>
      )}

      {subtitle && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.85, delay: 0.16, ease: LUXURY_EASE },
            },
          }}
          className={
            compact
              ? "mx-auto mt-1 hidden max-w-2xl text-sm leading-relaxed text-muted sm:block"
              : "mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base"
          }
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
