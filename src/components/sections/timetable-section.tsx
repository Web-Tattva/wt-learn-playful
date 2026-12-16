import { TimetableGrid } from "@/components/features/timetable-grid";
import { Section } from "@/components/primitives";
import type { SectionCopy, TimetableSlot, UiStrings } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type TimetableSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  slots: TimetableSlot[];
  programNames: Record<string, string>;
  labels: UiStrings["timetable"];
  viewAll?: { label: string; href: string };
  externalLabel?: string;
};

export function TimetableSection({
  id,
  tone,
  copy,
  slots,
  programNames,
  labels,
  viewAll,
  externalLabel,
}: TimetableSectionProps) {
  if (slots.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} viewAll={viewAll} externalLabel={externalLabel} />
      <TimetableGrid slots={slots} programNames={programNames} labels={labels} />
    </Section>
  );
}
