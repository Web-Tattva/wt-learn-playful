"use client";

import { m, AnimatePresence } from "motion/react";
import { useState } from "react";

import { useMotionSettings } from "@/components/motion/motion-provider";
import { Badge, Card, CardContent, Icon } from "@/components/primitives";
import type { ResultItem } from "@/lib/schema";

type ResultsCarouselProps = {
  items: ResultItem[];
  programNames: Record<string, string>;
  labels: {
    previous: string;
    next: string;
    slideOf: string;
    sample: string;
  };
};

/**
 * Interactive carousel for student milestones, toppers, or fitness transformations.
 * Uses Framer Motion (`m.div` via LazyMotion) when `lite` is off, and instant swap when on.
 */
export function ResultsCarousel({ items, programNames, labels }: ResultsCarouselProps) {
  const { lite } = useMotionSettings();
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;
  const current = items[index] ?? items[0];
  if (!current) return null;
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  const cardBody = (
    <Card className="rounded-3xl border-2 border-primary/20 bg-card shadow-md">
      <CardContent className="space-y-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Icon name={current.icon} className="size-6" />
            </span>
            <div>
              <p className="text-xs font-bold tracking-wide text-highlight uppercase">
                {programNames[current.program] ?? current.program} · {current.year}
              </p>
              <h3 className="font-heading text-xl font-bold text-foreground">{current.title}</h3>
            </div>
          </div>

          {current.sample ? (
            <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
              {labels.sample}
            </Badge>
          ) : null}
        </div>

        <div className="rounded-2xl bg-accent/60 p-4">
          <p className="font-heading text-base font-bold text-accent-foreground">{current.achievement}</p>
          <p className="mt-1 text-sm font-semibold text-primary">{current.metric}</p>
        </div>

        <blockquote className="text-base leading-relaxed text-muted-foreground italic">
          &ldquo;{current.quote}&rdquo;
        </blockquote>
      </CardContent>
    </Card>
  );

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {lite ? (
        cardBody
      ) : (
        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {cardBody}
          </m.div>
        </AnimatePresence>
      )}

      {items.length > 1 ? (
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label={labels.previous}
            className="inline-flex h-11 items-center gap-1.5 rounded-full border-2 bg-background px-4 text-sm font-bold text-foreground shadow-sm transition-colors hover:bg-accent"
          >
            <Icon name="chevron-left" className="size-4" />
            <span className="hidden sm:inline">{labels.previous}</span>
          </button>

          <div className="flex items-center" aria-label={labels.slideOf.replace("{current}", String(index + 1)).replace("{total}", String(items.length))}>
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="flex min-h-10 min-w-10 items-center justify-center p-2"
              >
                <span
                  className={
                    i === index
                      ? "block h-3 w-7 rounded-full bg-primary transition-all"
                      : "block size-3 rounded-full bg-border transition-all hover:bg-primary/50"
                  }
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label={labels.next}
            className="inline-flex h-11 items-center gap-1.5 rounded-full border-2 bg-background px-4 text-sm font-bold text-foreground shadow-sm transition-colors hover:bg-accent"
          >
            <span className="hidden sm:inline">{labels.next}</span>
            <Icon name="chevron-right" className="size-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
