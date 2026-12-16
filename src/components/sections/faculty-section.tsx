import { Badge, Card, CardContent, Icon, Section } from "@/components/primitives";
import type { SectionCopy, TeamMember } from "@/lib/schema";

import { SectionHeader } from "./section-header";
import type { SectionBaseProps } from "./types";

type FacultySectionProps = SectionBaseProps & {
  copy: SectionCopy;
  faculty: TeamMember[];
  sampleLabel: string;
  viewAll?: { label: string; href: string };
  externalLabel?: string;
};

export function FacultySection({
  id,
  tone,
  copy,
  faculty,
  sampleLabel,
  viewAll,
  externalLabel,
}: FacultySectionProps) {
  if (faculty.length === 0) return null;
  return (
    <Section id={id} tone={tone} aria-labelledby={`${id}-heading`}>
      <SectionHeader id={`${id}-heading`} copy={copy} viewAll={viewAll} externalLabel={externalLabel} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {faculty.map((member) => (
          <Card key={member.name} className="rounded-3xl border-2 bg-card shadow-sm">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-secondary font-heading text-xl font-bold text-primary">
                    {member.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground">{member.name}</h3>
                    <p className="text-sm font-semibold text-primary">{member.role}</p>
                  </div>
                </div>
                {member.sample ? (
                  <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                    {sampleLabel}
                  </Badge>
                ) : null}
              </div>

              {member.qualification || member.experience ? (
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground">
                  {member.qualification ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-accent-foreground">
                      <Icon name="graduation-cap" className="size-3.5" />
                      {member.qualification}
                    </span>
                  ) : null}
                  {member.experience ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1">
                      <Icon name="award" className="size-3.5" />
                      {member.experience}
                    </span>
                  ) : null}
                </div>
              ) : null}

              {member.bio ? <p className="text-sm leading-relaxed text-muted-foreground">{member.bio}</p> : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
