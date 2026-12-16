import { ResultsCarousel } from "@/components/features/results-carousel";
import { Section } from "@/components/primitives";
import type { ResultItem, SectionCopy, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type ResultsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  results: ResultItem[];
  programNames: Record<string, string>;
  labels: UiStrings["results"] & { sample: string };
  viewAll?: { label: string; href: string };
  externalLabel?: string;
};

export function ResultsSection({
  id,
  tone,
  copy,
  results,
  programNames,
  labels,
  viewAll,
  externalLabel,
}: ResultsSectionProps) {
  if (results.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} viewAll={viewAll} externalLabel={externalLabel} />
      <ResultsCarousel items={results} programNames={programNames} labels={labels} />
    </Section>
  );
}
