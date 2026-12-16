"use client";

import { LottieLight } from "lottie-react";
import { useEffect, useState } from "react";

export type LottiePlayerProps = {
  src: string;
  label?: string;
  loop?: boolean;
  className?: string;
};

/**
 * Dynamically loaded Lottie animation. Fetches its JSON from /public/lottie/
 * only after HeavyEffect confirms lite/reduced-motion/saveData are off and
 * the container is near the viewport.
 */
export function LottiePlayer({ src, label, loop = true, className }: LottiePlayerProps) {
  const [data, setData] = useState<object | null>(null);

  useEffect(() => {
    let active = true;
    fetch(src)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: object | null) => {
        if (active && json) setData(json);
      })
      .catch(() => {
        // Keep static poster fallback on fetch failure.
      });
    return () => {
      active = false;
    };
  }, [src]);

  if (!data) return null;

  return (
    <div
      className={className}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
    >
      <LottieLight src={data} autoplay loop={loop} className="h-full w-full" />
    </div>
  );
}
