"use client";

import { useEffect, useRef, useState } from "react";

import { useMotionSettings } from "@/components/motion/motion-provider";

type AnimatedCounterProps = {
  value: string;
  target?: number;
  suffix?: string;
};

/**
 * Displays a stat counter. Counts up once when scrolled into view unless
 * `features.lite` or `prefers-reduced-motion` is enabled, in which case the
 * final `value` renders immediately with zero JS animation work.
 */
export function AnimatedCounter({ value, target, suffix = "" }: AnimatedCounterProps) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (lite || target === undefined) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 900;
        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(target * eased);
          setDisplay(`${current.toLocaleString("en-IN")}${suffix}`);
          if (progress < 1) {
            frame = requestAnimationFrame(step);
          } else {
            setDisplay(value);
          }
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [lite, target, suffix, value]);

  return <span ref={ref}>{display}</span>;
}
