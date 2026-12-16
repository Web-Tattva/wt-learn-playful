"use client";

import { useEffect, useState } from "react";

import { useMotionSettings } from "@/components/motion/motion-provider";
import { Icon, SmartLink } from "@/components/primitives";
import type { Notice } from "@/lib/schema";

type NoticeTickerProps = {
  notices: Notice[];
  label: string;
  pauseLabel: string;
  playLabel: string;
  viewAllLabel: string;
  pinnedLabel: string;
  externalLabel: string;
};

/**
 * Rotating notice ticker bar. Automatically pauses when `lite` is on or the user
 * prefers reduced motion; also provides an explicit Pause/Play button.
 */
export function NoticeTicker({
  notices,
  label,
  pauseLabel,
  playLabel,
  viewAllLabel,
  pinnedLabel,
  externalLabel,
}: NoticeTickerProps) {
  const { lite } = useMotionSettings();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (lite || paused || notices.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % notices.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [lite, paused, notices.length]);

  if (notices.length === 0) return null;
  const current = notices[index] ?? notices[0];
  if (!current) return null;

  return (
    <div className="rounded-2xl border-2 border-primary/20 bg-secondary/70 px-4 py-3 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
            <Icon name="megaphone" className="size-3.5" />
            {label}
          </span>

          <div className="min-w-0 flex-1" aria-live={paused ? "polite" : "off"}>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {current.pinned ? (
                <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                  {pinnedLabel}
                </span>
              ) : null}
              <SmartLink
                href={current.href ?? "/notices"}
                externalLabel={externalLabel}
                className="truncate font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                {current.title}
              </SmartLink>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {notices.length > 1 ? (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? playLabel : pauseLabel}
              className="inline-flex size-9 items-center justify-center rounded-full border bg-background text-foreground transition-colors hover:bg-accent"
            >
              <Icon name={paused ? "play" : "pause"} className="size-3.5" />
            </button>
          ) : null}
          <SmartLink
            href="/notices"
            externalLabel={externalLabel}
            className="inline-flex h-9 items-center gap-1 rounded-full bg-background px-3.5 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-accent"
          >
            {viewAllLabel}
            <Icon name="chevron-right" className="size-3.5" />
          </SmartLink>
        </div>
      </div>
    </div>
  );
}
