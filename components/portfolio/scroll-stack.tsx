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
};

export function ScrollStack<T>({
  items,
  getKey,
  renderItem,
  label,
  header,
}: ScrollStackProps<T>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(progress, "change", (value) => {
    if (items.length <= 1) return;
    const next = Math.round(cardPosition(value, items.length));
    setActive((current) => (current === next ? current : next));
  });

  function scrollToIndex(index: number) {
    const track = trackRef.current;
    if (!track || items.length <= 1) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const top = window.scrollY + track.getBoundingClientRect().top;
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    const steps = items.length - 1;
    const hold = 0.42;
    const target = top + (clamped / (steps + hold)) * scrollable;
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
  const hold = steps > 0 ? 0.42 : 0;

  return (
    <div
      ref={trackRef}
      className="relative"
      style={{ height: `calc(100svh + ${(steps + hold) * 78}svh)` }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="sticky top-0 flex h-svh flex-col px-1 pb-4 pt-[4.75rem] outline-none sm:pt-24"
      >
        <div className="shrink-0">{header}</div>

        <div className="relative mx-auto min-h-0 w-full max-w-3xl flex-1 overflow-hidden">
          {items.map((item, index) => (
            <StackCard
              key={getKey(item)}
              index={index}
              total={items.length}
              progress={progress}
              active={active === index}
            >
              {renderItem(item, index)}
            </StackCard>
          ))}
        </div>

        <div className="mx-auto mt-3 flex w-full max-w-3xl shrink-0 items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => scrollToIndex(active - 1)}
            aria-label={`Previous ${label}`}
            disabled={active === 0}
            className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0a0a0a] disabled:opacity-35"
          >
            <ChevronUp className="h-4 w-4" />
          </button>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5">
              {items.map((item, itemIndex) => (
                <button
                  key={getKey(item)}
                  type="button"
                  aria-label={`Show ${label} ${itemIndex + 1}`}
                  aria-current={itemIndex === active}
                  onClick={() => scrollToIndex(itemIndex)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    itemIndex === active ? "w-7 bg-[#0a0a0a]" : "w-2 bg-black/15"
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
            className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0a0a0a] disabled:opacity-35"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function cardPosition(progress: number, total: number) {
  if (total <= 1) return 0;
  const steps = total - 1;
  const hold = 0.42;
  return Math.min(steps, progress * (steps + hold));
}

function StackCard({
  index,
  total,
  progress,
  active,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
  children: ReactNode;
}) {
  const y = useTransform(progress, (value) => {
    const position = cardPosition(value, total);
    return `${(index - position) * 100}%`;
  });
  const opacity = useTransform(progress, (value) => {
    const position = cardPosition(value, total);
    const distance = Math.abs(index - position);
    if (distance >= 0.92) return 0;
    return 1;
  });

  return (
    <motion.div
      style={{ y, opacity }}
      aria-hidden={!active}
      className={`absolute inset-0 ${
        active ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {children}
    </motion.div>
  );
}
