import { Button, Icon, SmartLink } from "@/components/primitives";
import type { SectionCopy } from "@/lib/schema";

type SectionHeaderProps = {
  id: string;
  copy: SectionCopy;
  viewAll?: { label: string; href: string };
  externalLabel?: string;
};

export function SectionHeader({ id, copy, viewAll, externalLabel = "" }: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-10">
      <div className="max-w-2xl space-y-2">
        {copy.eyebrow ? (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1 text-xs font-bold tracking-wide text-secondary-foreground uppercase">
            {copy.eyebrow}
          </p>
        ) : null}
        <h2 id={id} className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {copy.title}
        </h2>
        {copy.subtitle ? <p className="text-base text-muted-foreground sm:text-lg">{copy.subtitle}</p> : null}
      </div>

      {viewAll ? (
        <Button asChild variant="outline" className="h-10 shrink-0 self-start rounded-full px-5 font-bold sm:self-auto">
          <SmartLink href={viewAll.href} externalLabel={externalLabel}>
            {viewAll.label}
            <Icon name="arrow-right" className="size-4" />
          </SmartLink>
        </Button>
      ) : null}
    </div>
  );
}
