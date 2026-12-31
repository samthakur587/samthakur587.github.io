"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

type ScrollStackProps<T> = {
  items: readonly T[];
  getKey: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  label: string;
  header?: ReactNode;
  highlighted?: (item: T, index: number) => boolean;
};

export function ScrollStack<T>({
  items,
  getKey,
  renderItem,
  label,
  header,
  highlighted,
}: ScrollStackProps<T>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 32,
    mass: 0.7,
    restDelta: 0.0004,
  });

  useMotionValueEvent(progress, "change", (value) => {
    if (items.length <= 1) return;
    const next = frontIndex(cardPosition(value, items.length), items.length);
    setActive((current) => (current === next ? current : next));
  });

  function scrollToIndex(index: number) {
    const track = trackRef.current;
    if (!track || items.length <= 1) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const top = window.scrollY + track.getBoundingClientRect().top;
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    const target = top + settledProgress(clamped, items.length) * scrollable;
    window.scrollTo({ top: target, behavior: "smooth" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(active + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(active - 1);
    }
  }

  if (items.length === 0) return null;

  const steps = Math.max(items.length - 1, 0);
  const units = steps > 0 ? trackUnits(items.length) : 0;

  return (
    <div
      ref={trackRef}
      className="relative"
      style={{ height: `calc(100svh + ${units * 96}svh)` }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="sticky top-0 h-svh overflow-hidden outline-none"
      >
        <div className="pointer-events-none absolute inset-x-0 top-[4.85rem] z-20 flex justify-center sm:top-[5.1rem]">
          {header}
        </div>

        <div className="absolute inset-x-1.5 top-1.5 bottom-1.5 z-0 isolate overflow-hidden sm:inset-x-2 sm:top-2 sm:bottom-2">
          {items.map((item, index) => (
            <StackCard
              key={getKey(item)}
              index={index}
              total={items.length}
              progress={progress}
              active={active === index}
              highlighted={highlighted?.(item, index) ?? false}
            >
              {renderItem(item, index)}
            </StackCard>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-30 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-4">
          <button
            type="button"
            onClick={() => scrollToIndex(active - 1)}
            aria-label={`Previous ${label}`}
            disabled={active === 0}
            className="glass-pill pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0a0a0a] disabled:opacity-35"
          >
            <ChevronUp className="h-4 w-4" />
          </button>

          <div className="pointer-events-auto flex flex-col items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 backdrop-blur-md">
            <div className="flex items-center gap-1.5">
              {items.map((item, itemIndex) => (
                <button
                  key={getKey(item)}
                  type="button"
                  aria-label={`Show ${label} ${itemIndex + 1}`}
                  aria-current={itemIndex === active}
                  onClick={() => scrollToIndex(itemIndex)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    itemIndex === active
                      ? "w-7 bg-[#0a0a0a]"
                      : highlighted?.(item, itemIndex)
                        ? "w-2 bg-[#0a0a0a] ring-2 ring-[#0a0a0a]/25 ring-offset-1 ring-offset-white"
                        : "w-2 bg-black/15"
                  }`}
                />
              ))}
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              {active + 1} / {items.length} · Scroll
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollToIndex(active + 1)}
            aria-label={`Next ${label}`}
            disabled={active === items.length - 1}
            className="glass-pill pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0a0a0a] disabled:opacity-35"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

const HOLD = 0.22;
const STACK_Y = 16;
const STACK_SCALE = 0.035;
const FRONT_AT = 0.78;

function smoothstep(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

function trackUnits(total: number) {
  if (total <= 1) return 0;
  const steps = total - 1;
  return HOLD + steps * (1 + HOLD);
}

function settledProgress(index: number, total: number) {
  const units = trackUnits(total);
  if (units <= 0) return 0;
  if (index <= 0) return HOLD / 2 / units;
  const unit = HOLD + index * (1 + HOLD) - HOLD / 2;
  return Math.min(1, unit / units);
}

function frontIndex(position: number, total: number) {
  const base = Math.floor(position);
  const local = position - base;
  const index = local >= FRONT_AT ? base + 1 : base;
  return Math.min(total - 1, Math.max(0, index));
}

function stackSlot(depth: number) {
  const stacked = Math.min(Math.max(depth, 0), 2.2);
  return {
    y: stacked * STACK_Y,
    scale: 1 - stacked * STACK_SCALE,
    opacity: depth > 2.3 ? Math.max(0, 1 - (depth - 2.3) / 0.4) : 1,
  };
}

function cardPosition(progress: number, total: number) {
  if (total <= 1) return 0;
  const steps = total - 1;
  const units = trackUnits(total);
  let raw = Math.min(1, Math.max(0, progress)) * units;
  if (raw <= HOLD) return 0;
  raw -= HOLD;
  const segment = 1 + HOLD;
  const stepIndex = Math.min(steps - 1, Math.floor(raw / segment));
  const local = raw - stepIndex * segment;
  if (local >= 1) return stepIndex + 1;
  return stepIndex + smoothstep(local);
}

function cardPose(depth: number) {
  if (depth >= 1) {
    const slot = stackSlot(depth);
    return {
      y: `${slot.y}px`,
      scale: slot.scale,
      opacity: slot.opacity,
      zIndex: Math.round(34 - Math.min(depth, 3) * 3),
      content: 0,
    };
  }

  // Next card rises from below and covers the screen.
  if (depth > 0) {
    const t = 1 - depth;
    const u = smoothstep(t);
    return {
      y: `${(1 - u) * 112}%`,
      scale: 1,
      opacity: 1,
      zIndex: 80,
      content: 1,
    };
  }

  if (depth > -1) {
    const t = -depth;
    return {
      y: "0%",
      scale: 1,
      opacity: t >= 0.98 ? 0 : 1,
      zIndex: 50,
      content: 1,
    };
  }

  return {
    y: "12%",
    scale: 0.98,
    opacity: 0,
    zIndex: 10,
    content: 0,
  };
}

function StackCard({
  index,
  total,
  progress,
  active,
  highlighted,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
  highlighted: boolean;
  children: ReactNode;
}) {
  const y = useTransform(progress, (value) => {
    return cardPose(index - cardPosition(value, total)).y;
  });
  const scale = useTransform(progress, (value) => {
    return cardPose(index - cardPosition(value, total)).scale;
  });
  const opacity = useTransform(progress, (value) => {
    return cardPose(index - cardPosition(value, total)).opacity;
  });
  const zIndex = useTransform(progress, (value) => {
    return cardPose(index - cardPosition(value, total)).zIndex;
  });
  const contentOpacity = useTransform(progress, (value) => {
    return cardPose(index - cardPosition(value, total)).content;
  });
  const interactive = useTransform(progress, (value) => {
    return index === frontIndex(cardPosition(value, total), total) ? "auto" : "none";
  });
  const visibility = useTransform(opacity, (value) =>
    value < 0.02 ? "hidden" : "visible",
  );

  return (
    <motion.div
      style={{ y, scale, opacity, zIndex, visibility, pointerEvents: interactive }}
      aria-hidden={!active}
      className={`absolute inset-x-0 top-0 bottom-0 origin-bottom overflow-hidden rounded-[24px] bg-white sm:rounded-[28px] ${
        highlighted
          ? "border-2 border-[#0a0a0a] shadow-[0_22px_58px_-22px_rgba(10,10,14,0.32)]"
          : "border border-black/[0.06] shadow-[0_22px_58px_-26px_rgba(10,10,14,0.16)]"
      }`}
    >
      <motion.div style={{ opacity: contentOpacity }} className="h-full">
        {children}
      </motion.div>
    </motion.div>
  );
}
