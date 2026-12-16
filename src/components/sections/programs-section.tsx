import { Section } from "@/components/primitives";
import type { Program, SectionCopy } from "@/lib/schema";

import { ProgramsFilterGrid } from "./programs-filter-grid";
import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ProgramsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  programs: Program[];
  allCategoriesLabel: string;
  learnMoreLabel: string;
  filterable?: boolean;
  viewAll?: { label: string; href: string };
  externalLabel?: string;
};

export function ProgramsSection({
  id,
  tone,
  copy,
  programs,
  allCategoriesLabel,
  learnMoreLabel,
  filterable = false,
  viewAll,
  externalLabel,
}: ProgramsSectionProps) {
  if (programs.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} viewAll={viewAll} externalLabel={externalLabel} />
      <ProgramsFilterGrid
        programs={programs}
        allCategoriesLabel={allCategoriesLabel}
        learnMoreLabel={learnMoreLabel}
        filterable={filterable}
      />
    </Section>
  );
}
