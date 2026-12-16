import { NoticeTicker } from "@/components/features/notice-ticker";
import { Section } from "@/components/primitives";
import type { Notice, UiStrings } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type NoticesSectionProps = SectionBaseProps & {
  notices: Notice[];
  labels: UiStrings["notices"];
  externalLabel: string;
};

export function NoticesSection({ id, tone, notices, labels, externalLabel }: NoticesSectionProps) {
  if (notices.length === 0) return null;
  return (
    <Section id={id} tone={tone} size="sm">
      <NoticeTicker
        notices={notices}
        label={labels.tickerLabel}
        pauseLabel={labels.pauseTicker}
        playLabel={labels.playTicker}
        viewAllLabel={labels.viewAll}
        pinnedLabel={labels.pinned}
        externalLabel={externalLabel}
      />
    </Section>
  );
}
