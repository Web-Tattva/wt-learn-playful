"use client";

import { useState } from "react";

import { Badge, Button, Card, CardContent, Icon } from "@/components/primitives";
import type { Notice, PortalProfile, TimetableSlot, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

type PortalDashboardProps = {
  profiles: PortalProfile[];
  timetable: TimetableSlot[];
  notices: Notice[];
  programNames: Record<string, string>;
  labels: UiStrings["portal"];
  sampleLabel: string;
};

/**
 * UI-only mock Student / Member Portal Dashboard.
 * Lets visitors switch between demo profiles, inspect attendance, schedule, milestones,
 * and test a mock fee-payment state toggle.
 */
export function PortalDashboard({
  profiles,
  timetable,
  notices,
  programNames,
  labels,
  sampleLabel,
}: PortalDashboardProps) {
  const [activeId, setActiveId] = useState(profiles[0]?.id ?? "");
  const [paidOverrides, setPaidOverrides] = useState<Record<string, boolean>>({});

  const profile = profiles.find((p) => p.id === activeId) ?? profiles[0];
  if (!profile) return null;

  const isPaid = paidOverrides[profile.id] ?? profile.feeStatus === "Paid";
  const mySchedule = timetable.filter((slot) => slot.program === profile.program).slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Profile switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 bg-card p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-muted-foreground">{labels.switchProfile}:</span>
          {profiles.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              className={cn(
                "h-10 rounded-full px-4 text-sm font-bold transition-colors",
                p.id === profile.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              {p.studentName}
            </button>
          ))}
        </div>
        {profile.sample ? (
          <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
            {sampleLabel}
          </Badge>
        ) : null}
      </div>

      {/* Top KPI cards */}
      <div className="grid gap-5 md:grid-cols-3">
        <Card className="rounded-2xl border-2 shadow-sm">
          <CardContent className="space-y-2 p-5">
            <p className="text-xs font-bold tracking-wide text-highlight uppercase">
              {programNames[profile.program] ?? profile.program}
            </p>
            <h2 className="font-heading text-xl font-bold text-foreground">{profile.studentName}</h2>
            <p className="text-sm text-muted-foreground">
              {labels.batchLabel}: <strong className="text-foreground">{profile.batchName}</strong>
            </p>
            <p className="text-sm text-muted-foreground">
              {labels.mentorLabel}: <strong className="text-foreground">{profile.mentor}</strong>
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 shadow-sm">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-muted-foreground">{labels.attendanceLabel}</span>
              <span className="font-heading text-2xl font-bold text-primary">{profile.attendancePercent}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-success transition-all"
                style={{ width: `${profile.attendancePercent}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">{profile.parentName}</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 shadow-sm">
          <CardContent className="flex h-full flex-col justify-between gap-3 p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-muted-foreground">{labels.feeStatusLabel}</p>
                <p className="font-heading text-2xl font-bold text-foreground">{profile.feeAmount}</p>
                <p className="text-xs text-muted-foreground">
                  {labels.nextDueLabel}: {profile.nextDueDate}
                </p>
              </div>
              <Badge
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-bold",
                  isPaid ? "bg-success text-white" : "bg-destructive text-destructive-foreground",
                )}
              >
                {isPaid ? "Paid" : "Due"}
              </Badge>
            </div>
            {!isPaid ? (
              <Button
                type="button"
                size="sm"
                className="h-10 w-full rounded-full font-bold"
                onClick={() => setPaidOverrides((prev) => ({ ...prev, [profile.id]: true }))}
              >
                {labels.payFeeCta}
              </Button>
            ) : (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-success">
                <Icon name="circle-check" className="size-4" />
                {labels.payFeeDone}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bottom grid: Schedule + Milestones + Notices */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="rounded-2xl border-2 shadow-sm">
          <CardContent className="space-y-3 p-5">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <Icon name="calendar" className="size-5 text-primary" />
              {labels.scheduleHeading}
            </h3>
            <ul className="divide-y text-sm">
              {mySchedule.map((slot) => (
                <li key={slot.id} className="py-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-primary">
                    <span>{slot.day}</span>
                    <span>{slot.time}</span>
                  </div>
                  <p className="font-semibold text-foreground">{slot.activity}</p>
                  <p className="text-xs text-muted-foreground">{slot.room}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 shadow-sm">
          <CardContent className="space-y-3 p-5">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <Icon name="trophy" className="size-5 text-primary" />
              {labels.milestonesHeading}
            </h3>
            <ul className="space-y-3">
              {profile.milestones.map((m) => (
                <li key={m.title} className="rounded-xl bg-surface p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-sm font-bold text-foreground">{m.title}</span>
                    <Badge
                      variant={m.status === "Achieved" ? "default" : "secondary"}
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    >
                      {m.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{m.note}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-2 shadow-sm">
          <CardContent className="space-y-3 p-5">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <Icon name="bell" className="size-5 text-primary" />
              {labels.noticesHeading}
            </h3>
            <ul className="divide-y text-sm">
              {notices.slice(0, 4).map((n) => (
                <li key={n.id} className="py-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="font-bold text-highlight">{n.category}</span>
                    <span>{n.date}</span>
                  </div>
                  <p className="mt-0.5 font-semibold text-foreground">{n.title}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
