import { BatchCard, type BatchCardLabels } from "@/components/features/batch-card";
import { Section } from "@/components/primitives";
import type { Batch, SectionCopy } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type BatchesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  batches: Batch[];
  programNames: Record<string, string>;
  labels: BatchCardLabels;
  viewAll?: { label: string; href: string };
};

export function BatchesSection({
  id,
  tone,
  copy,
  batches,
  programNames,
  labels,
  viewAll,
}: BatchesSectionProps) {
  if (batches.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader
        id={`${id}-heading`}
        copy={copy}
        viewAll={viewAll}
        externalLabel={labels.externalLabel}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {batches.map((batch) => (
          <BatchCard
            key={batch.id}
            batch={batch}
            programTitle={programNames[batch.program]}
            labels={labels}
          />
        ))}
      </div>
    </Section>
  );
}
