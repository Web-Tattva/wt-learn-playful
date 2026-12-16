import { Badge, Button, Card, CardContent, Icon, SmartLink } from "@/components/primitives";
import type { Batch } from "@/lib/schema";

export type BatchCardLabels = {
  seatsLeft: string;
  lastSeats: string;
  full: string;
  starts: string;
  mentor: string;
  enrollCta: string;
  externalLabel: string;
};

type BatchCardProps = {
  batch: Batch;
  programTitle?: string;
  labels: BatchCardLabels;
};

/**
 * Reusable Batch card displaying timing, days, mentor, and live seats-left badge.
 */
export function BatchCard({ batch, programTitle, labels }: BatchCardProps) {
  const isFull = batch.seatsLeft === 0;
  const isLow = batch.seatsLeft > 0 && batch.seatsLeft <= 3;

  const seatText = isFull
    ? labels.full
    : isLow
      ? labels.lastSeats.replace("{count}", String(batch.seatsLeft))
      : labels.seatsLeft.replace("{count}", String(batch.seatsLeft));

  return (
    <Card className="flex h-full flex-col justify-between rounded-2xl border-2 border-border/80 bg-card shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              {programTitle ? (
                <p className="text-xs font-bold tracking-wide text-highlight uppercase">{programTitle}</p>
              ) : null}
              <h3 className="font-heading text-lg font-bold text-foreground">{batch.name}</h3>
            </div>
            <Badge
              variant={isFull ? "secondary" : "default"}
              className={
                isFull
                  ? "rounded-full px-3 py-1 text-xs font-semibold"
                  : isLow
                    ? "rounded-full bg-destructive px-3 py-1 text-xs font-bold text-destructive-foreground"
                    : "rounded-full bg-success px-3 py-1 text-xs font-bold text-white"
              }
            >
              {seatText}
            </Badge>
          </div>

          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Icon name="calendar" className="size-4 shrink-0 text-primary" />
              <span>{batch.days}</span>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="clock" className="size-4 shrink-0 text-primary" />
              <span>{batch.time}</span>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="sparkles" className="size-4 shrink-0 text-primary" />
              <span>
                {labels.starts}: <strong className="font-semibold text-foreground">{batch.startDate}</strong>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="users" className="size-4 shrink-0 text-primary" />
              <span>
                {labels.mentor}: <strong className="font-semibold text-foreground">{batch.mentor}</strong>
              </span>
            </li>
          </ul>
        </div>

        <Button asChild disabled={isFull} className="h-11 w-full rounded-full font-bold">
          <SmartLink
            href={`/admissions?program=${encodeURIComponent(batch.program)}&batch=${encodeURIComponent(batch.id)}`}
            externalLabel={labels.externalLabel}
          >
            {labels.enrollCta}
            <Icon name="arrow-right" className="size-4" />
          </SmartLink>
        </Button>
      </CardContent>
    </Card>
  );
}
