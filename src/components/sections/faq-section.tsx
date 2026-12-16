import { Icon, Section } from "@/components/primitives";
import type { Faq, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type FaqSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  faqs: Faq[];
  viewAll?: { label: string; href: string };
  externalLabel?: string;
};

export function FaqSection({ id, tone, copy, faqs, viewAll, externalLabel }: FaqSectionProps) {
  if (faqs.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} viewAll={viewAll} externalLabel={externalLabel} />
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border-2 bg-card px-5 py-4 shadow-xs open:border-primary/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <Icon
                name="chevron-right"
                className="size-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-90"
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
