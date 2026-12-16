"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useMotionSettings } from "./motion-provider";

/**
 * Gate for heavy effects (Lottie characters, video, 3D, scroll scrub).
 *
 * The poster (a static image or plain markup) is server-rendered and always shown first.
 * The effect's code is only downloaded and mounted when ALL of these hold:
 * - site.json features.lite is false,
 * - the visitor does not prefer reduced motion,
 * - the visitor has not turned on data saver (navigator.connection.saveData),
 * - the poster has scrolled near the viewport.
 * Otherwise the poster stays: that is the fallback.
 */
const EFFECTS = {
  lottie: dynamic(() => import("./effects/lottie-player").then((m) => m.LottiePlayer), { ssr: false }),
};

type EffectProps = {
  lottie: { src: string; label?: string; loop?: boolean; className?: string };
};

type HeavyEffectProps<K extends keyof typeof EFFECTS> = {
  effect: K;
  props: EffectProps[K];
  poster: ReactNode;
  className?: string;
};

export function HeavyEffect<K extends keyof typeof EFFECTS>({ effect, props, poster, className }: HeavyEffectProps<K>) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (lite) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const el = ref.current;
    if (!el) return;

    let timer: number | undefined;
    let idleId: number | undefined;
    let mounted = false;
    const mount = () => {
      if (mounted) return;
      mounted = true;
      setEnabled(true);
    };
    const scheduleMount = () => {
      timer = window.setTimeout(mount, 7000);
      window.addEventListener("pointerdown", mount, { once: true, passive: true });
      window.addEventListener("scroll", mount, { once: true, passive: true });
      window.addEventListener("touchstart", mount, { once: true, passive: true });
      window.addEventListener("keydown", mount, { once: true, passive: true });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          scheduleMount();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener("pointerdown", mount);
      window.removeEventListener("scroll", mount);
      window.removeEventListener("touchstart", mount);
      window.removeEventListener("keydown", mount);
    };
  }, [lite]);

  const Effect = EFFECTS[effect] as React.ComponentType<EffectProps[K]>;
  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      {poster}
      {enabled ? <Effect {...props} /> : null}
    </div>
  );
}
