"use client";

import { useMemo, useState } from "react";

import { Card, CardContent, Icon } from "@/components/primitives";
import { TIMETABLE_DAYS, type TimetableDay, type TimetableSlot } from "@/lib/schema";
import { cn } from "@/lib/utils";

type TimetableGridProps = {
  slots: TimetableSlot[];
  programNames: Record<string, string>;
  labels: {
    allDays: string;
    allPrograms: string;
    empty: string;
    roomLabel: string;
  };
};

/**
 * Interactive weekly timetable / schedule grid with day and program filter pills.
 */
export function TimetableGrid({ slots, programNames, labels }: TimetableGridProps) {
  const [selectedDay, setSelectedDay] = useState<TimetableDay | "all">("all");
  const [selectedProgram, setSelectedProgram] = useState<string>("all");

  const programSlugs = useMemo(
    () => Array.from(new Set(slots.map((s) => s.program))),
    [slots],
  );

  const availableDays = useMemo(
    () => TIMETABLE_DAYS.filter((d) => slots.some((s) => s.day === d)),
    [slots],
  );

  const filtered = useMemo(
    () =>
      slots.filter(
        (s) =>
          (selectedDay === "all" || s.day === selectedDay) &&
          (selectedProgram === "all" || s.program === selectedProgram),
      ),
    [slots, selectedDay, selectedProgram],
  );

  const groupedByDay = useMemo(() => {
    const map = new Map<TimetableDay, TimetableSlot[]>();
    for (const day of availableDays) {
      const daySlots = filtered.filter((s) => s.day === day);
      if (daySlots.length > 0) map.set(day, daySlots);
    }
    return Array.from(map.entries());
  }, [availableDays, filtered]);

  return (
    <div className="space-y-6">
      {/* Filter bar */}
      <div className="flex flex-col gap-4 rounded-2xl border-2 bg-card p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={labels.allDays}>
          <button
            type="button"
            onClick={() => setSelectedDay("all")}
            className={cn(
              "h-10 rounded-full px-4 text-sm font-bold transition-colors",
              selectedDay === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {labels.allDays}
          </button>
          {availableDays.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={cn(
                "h-10 rounded-full px-4 text-sm font-bold transition-colors",
                selectedDay === day
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={labels.allPrograms}>
          <button
            type="button"
            onClick={() => setSelectedProgram("all")}
            className={cn(
              "h-10 rounded-full px-3.5 text-xs font-bold transition-colors",
              selectedProgram === "all"
                ? "bg-secondary text-secondary-foreground ring-2 ring-primary/40"
                : "border bg-background text-muted-foreground hover:bg-muted",
            )}
          >
            {labels.allPrograms}
          </button>
          {programSlugs.map((slug) => (
            <button
              key={slug}
              type="button"
              onClick={() => setSelectedProgram(slug)}
              className={cn(
                "h-10 rounded-full px-3.5 text-xs font-bold transition-colors",
                selectedProgram === slug
                  ? "bg-secondary text-secondary-foreground ring-2 ring-primary/40"
                  : "border bg-background text-muted-foreground hover:bg-muted",
              )}
            >
              {programNames[slug] ?? slug}
            </button>
          ))}
        </div>
      </div>

      {groupedByDay.length === 0 ? (
        <Card className="rounded-2xl border-dashed">
          <CardContent className="py-10 text-center text-muted-foreground">{labels.empty}</CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groupedByDay.map(([day, daySlots]) => (
            <Card key={day} className="overflow-hidden rounded-2xl border-2 shadow-sm">
              <div className="flex items-center justify-between bg-secondary px-5 py-3">
                <h3 className="font-heading text-lg font-bold text-secondary-foreground">{day}</h3>
                <span className="rounded-full bg-background/80 px-2.5 py-0.5 text-xs font-bold text-foreground">
                  {daySlots.length}
                </span>
              </div>
              <CardContent className="divide-y p-0">
                {daySlots.map((slot) => (
                  <div key={slot.id} className="space-y-1.5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                        <Icon name="clock" className="size-3.5" />
                        {slot.time}
                      </span>
                      <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
                        {programNames[slot.program] ?? slot.program}
                      </span>
                    </div>
                    <p className="font-heading text-base font-semibold text-foreground">{slot.activity}</p>
                    <p className="text-xs text-muted-foreground">
                      {labels.roomLabel}: {slot.room} · {slot.mentor}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
