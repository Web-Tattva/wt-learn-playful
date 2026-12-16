import { Badge, Card, CardContent, Icon, Section } from "@/components/primitives";
import type { SectionCopy, Testimonial } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ReviewsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  reviews: Testimonial[];
  programNames: Record<string, string>;
  sampleLabel: string;
};

export function ReviewsSection({
  id,
  tone,
  copy,
  reviews,
  programNames,
  sampleLabel,
}: ReviewsSectionProps) {
  if (reviews.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <Card key={`${review.name}-${review.quote.slice(0, 16)}`} className="flex h-full flex-col rounded-3xl border-2 bg-card shadow-sm">
            <CardContent className="flex flex-1 flex-col justify-between gap-4 p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div role="img" className="flex gap-1 text-primary" aria-label={`${review.rating} / 5`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Icon key={idx} name="star" className="size-4 fill-current" />
                    ))}
                  </div>
                  {review.sample ? (
                    <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                      {sampleLabel}
                    </Badge>
                  ) : null}
                </div>
                <blockquote className="text-sm leading-relaxed text-foreground">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="border-t pt-3 text-sm">
                <p className="font-heading font-bold text-foreground">{review.name}</p>
                <p className="text-xs text-muted-foreground">
                  {[review.location, review.program ? programNames[review.program] : undefined]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
