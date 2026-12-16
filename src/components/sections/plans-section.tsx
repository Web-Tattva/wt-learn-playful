import { PlanComparison } from "@/components/features/plan-comparison";
import { Section } from "@/components/primitives";
import type { PlansData, SectionCopy, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type PlansSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  data: PlansData;
  labels: UiStrings["plans"];
  externalLabel: string;
};

export function PlansSection({ id, tone, copy, data, labels, externalLabel }: PlansSectionProps) {
  if (data.plans.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} />
      <PlanComparison
        data={data}
        recommendedLabel={labels.recommended}
        featureHeader={labels.featureHeader}
        externalLabel={externalLabel}
      />
    </Section>
  );
}
