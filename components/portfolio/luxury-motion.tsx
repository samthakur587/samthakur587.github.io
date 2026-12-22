"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function LuxuryScrollThread() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#0a0a0a]"
    />
  );
}

type SlideRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  distance?: number;
};

export function SlideReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 36,
}: SlideRevealProps) {
  const initial =
    direction === "left"
      ? { opacity: 0, x: -distance, y: 0 }
      : direction === "right"
        ? { opacity: 0, x: distance, y: 0 }
        : { opacity: 0, x: 0, y: distance };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type ParallaxGlideProps = {
  children: ReactNode;
  className?: string;
  offset?: number;
};

export function ParallaxGlide({
  children,
  className,
  offset = 24,
}: ParallaxGlideProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.6 });

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
