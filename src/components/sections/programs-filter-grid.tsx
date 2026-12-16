"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Badge, Card, CardContent, Icon, Image } from "@/components/primitives";
import type { Program } from "@/lib/schema";
import { cn } from "@/lib/utils";

type ProgramsFilterGridProps = {
  programs: Program[];
  allCategoriesLabel: string;
  learnMoreLabel: string;
  filterable?: boolean;
};

export function ProgramsFilterGrid({
  programs,
  allCategoriesLabel,
  learnMoreLabel,
  filterable = false,
}: ProgramsFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(
    () => Array.from(new Set(programs.map((p) => p.category))),
    [programs],
  );

  const visible = useMemo(
    () =>
      selectedCategory === "all"
        ? programs
        : programs.filter((p) => p.category === selectedCategory),
    [programs, selectedCategory],
  );

  return (
    <div className="space-y-6">
      {filterable && categories.length > 1 ? (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "h-10 rounded-full px-4 text-sm font-bold transition-colors",
              selectedCategory === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {allCategoriesLabel}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "h-10 rounded-full px-4 text-sm font-bold transition-colors",
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((program) => (
          <Card
            key={program.slug}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 bg-card shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            {program.image ? (
              <div className="overflow-hidden bg-surface">
                <Image
                  image={program.image}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            ) : null}

            <CardContent className="flex flex-1 flex-col gap-4 p-6">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-bold">
                  {program.ageGroup}
                </Badge>
                <span className="flex size-10 items-center justify-center rounded-2xl bg-accent text-primary">
                  <Icon name={program.icon} className="size-5" />
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-xl font-bold text-foreground">
                  <Link
                    href={`/programs/${program.slug}`}
                    className="after:absolute after:inset-0 after:rounded-3xl"
                  >
                    {program.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{program.summary}</p>
              </div>

              <div className="mt-auto flex items-center justify-between border-t pt-4 text-sm">
                <span className="font-heading font-bold text-primary">{program.fee}</span>
                <span className="inline-flex items-center gap-1 font-bold text-foreground" aria-hidden="true">
                  {learnMoreLabel}
                  <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
