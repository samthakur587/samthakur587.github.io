"use client";

import { LUXURY_EASE } from "@/components/portfolio/luxury-motion";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useCallback,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

const SWIPE_OFFSET = 64;
const SWIPE_VELOCITY = 420;

type SwipeStackProps<T> = {
  items: readonly T[];
  getKey: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  label: string;
};

export function SwipeStack<T>({
  items,
  getKey,
  renderItem,
  label,
}: SwipeStackProps<T>) {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 1]);

  const go = useCallback(
    (delta: number) => {
      setIndex(([current]) => [
        (current + delta + items.length) % items.length,
        delta > 0 ? 1 : -1,
      ]);
    },
    [items.length]
  );

  function onDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -SWIPE_OFFSET || info.velocity.x < -SWIPE_VELOCITY) {
      go(1);
    } else if (info.offset.x > SWIPE_OFFSET || info.velocity.x > SWIPE_VELOCITY) {
      go(-1);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  }

  if (items.length === 0) return null;

  const current = items[index];

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="relative outline-none"
      >
        {items.length > 2 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-7 bottom-0 rounded-[32px] bg-white/40 shadow-[0_18px_40px_-28px_rgba(10,10,14,0.18)]"
          />
        )}
        {items.length > 1 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-3.5 bottom-0 rounded-[32px] bg-white/70 shadow-[0_18px_40px_-24px_rgba(10,10,14,0.16)]"
          />
        )}

        <div className="relative pt-8">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={getKey(current)}
              custom={direction}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              dragDirectionLock
              onDragStart={(event) => event.preventDefault()}
              onDragEnd={onDragEnd}
              initial={{ opacity: 0, x: direction * 72, rotate: direction * 1.4 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: direction * -72, rotate: direction * -1.4 }}
              transition={{ duration: 0.38, ease: LUXURY_EASE }}
              className="swipe-card cursor-grab touch-pan-y active:cursor-grabbing"
            >
              {renderItem(current, index)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={`Previous ${label}`}
          className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0a0a0a]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5">
            {items.map((item, itemIndex) => (
              <button
                key={getKey(item)}
                type="button"
                aria-label={`Show ${label} ${itemIndex + 1}`}
                aria-current={itemIndex === index}
                onClick={() =>
                  setIndex(([currentIndex]) => [
                    itemIndex,
                    itemIndex >= currentIndex ? 1 : -1,
                  ])
                }
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  itemIndex === index ? "w-7 bg-[#0a0a0a]" : "w-2 bg-black/15"
                }`}
              />
            ))}
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            {index + 1} / {items.length} · Swipe
          </p>
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label={`Next ${label}`}
          className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0a0a0a]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
