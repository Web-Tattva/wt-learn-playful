import { Button, Icon, Section, SmartLink } from "@/components/primitives";
import type { Link } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type CtaSectionProps = SectionBaseProps & {
  copy: {
    title: string;
    subtitle?: string;
    primary: Link;
    secondary?: Link;
  };
  externalLabel: string;
};

export function CtaSection({ id, tone, copy, externalLabel }: CtaSectionProps) {
  return (
    <Section id={id} tone={tone} size="sm" aria-labelledby={`${id}-heading`}>
      <div className="relative overflow-hidden rounded-[2.25rem] bg-primary px-6 py-12 text-center text-primary-foreground shadow-lg sm:px-12 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-12 size-44 rounded-full bg-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-14 size-52 rounded-full bg-white/10"
        />

        <div className="relative mx-auto max-w-2xl space-y-4">
          <h2 id={`${id}-heading`} className="font-heading text-3xl font-bold sm:text-4xl">
            {copy.title}
          </h2>
          {copy.subtitle ? (
            <p className="text-base text-primary-foreground/90 sm:text-lg">{copy.subtitle}</p>
          ) : null}
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="h-12 rounded-full px-7 text-base font-bold shadow-sm"
            >
              <SmartLink href={copy.primary.href} externalLabel={externalLabel}>
                {copy.primary.label}
                <Icon name="arrow-right" className="size-4" />
              </SmartLink>
            </Button>
            {copy.secondary ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-2 border-primary-foreground/40 bg-transparent px-7 text-base font-bold text-primary-foreground hover:bg-white/15"
              >
                <SmartLink href={copy.secondary.href} externalLabel={externalLabel}>
                  {copy.secondary.label}
                </SmartLink>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}
