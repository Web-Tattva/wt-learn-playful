import { AnimatedCounter } from "@/components/features/animated-counter";
import { Badge, Card, CardContent, Icon, Section } from "@/components/primitives";
import type { SectionCopy, Stat } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type StatsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  stats: Stat[];
  sampleLabel: string;
};

export function StatsSection({ id, tone, copy, stats, sampleLabel }: StatsSectionProps) {
  if (stats.length === 0) return null;
  return (
    <Section id={id} tone={tone} size="sm" aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="rounded-2xl border-2 bg-card shadow-sm">
            <CardContent className="flex flex-col items-start gap-3 p-6">
              <div className="flex w-full items-center justify-between gap-2">
                {stat.icon ? (
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <Icon name={stat.icon} className="size-5" />
                  </span>
                ) : (
                  <span />
                )}
                {stat.sample ? (
                  <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                    {sampleLabel}
                  </Badge>
                ) : null}
              </div>
              <p className="font-heading text-3xl font-bold text-primary sm:text-4xl">
                <AnimatedCounter value={stat.value} target={stat.numericTarget} suffix={stat.suffix} />
              </p>
              <p className="text-sm font-semibold text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
