/**
 * Section registry: lets content/site.json reorder sections per page.
 *
 * Every page lists its sections, in order, in site.json `pages.<page>.sections`
 * (validated by SHARED_SECTION_KEYS in src/lib/schema.ts).
 * SectionList alternates the background tone (default / surface) by position,
 * so any order looks balanced. Sections with no data render nothing.
 */
import { Fragment, type ReactNode } from "react";

import {
  getBatches,
  getFaqs,
  getFeaturedPrograms,
  getGallery,
  getNotices,
  getPlans,
  getPrograms,
  getResults,
  getSite,
  getStats,
  getTeam,
  getTestimonials,
  getTimetable,
} from "@/lib/data";
import type { Program, SharedSectionKey } from "@/lib/schema";

import { BatchesSection } from "./batches-section";
import { CtaSection } from "./cta-section";
import { FacultySection } from "./faculty-section";
import { FaqSection } from "./faq-section";
import { GallerySection } from "./gallery-section";
import { NoticesSection } from "./notices-section";
import { PlansSection } from "./plans-section";
import { ProgramsSection } from "./programs-section";
import { ResultsSection } from "./results-section";
import { ReviewsSection } from "./reviews-section";
import { StatsSection } from "./stats-section";
import { TimetableSection } from "./timetable-section";
import type { SectionTone } from "./types";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

/** Renders sections in the order given by site.json. */
export function SectionList<K extends string>({
  order,
  sections,
}: {
  order: readonly K[];
  sections: Record<K, SectionRender>;
}) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>
          {sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}
        </Fragment>
      ))}
    </>
  );
}

type SharedOptions = {
  /** Program detail context: filters batches, timetable, results, reviews, FAQs. */
  program?: Program;
  /** Show every program with category filter pills (programs index page). */
  allPrograms?: boolean;
  /** Compact limits + "View all" links for the home page. */
  homeMode?: boolean;
};

/** Render functions for every shared section, loaded from src/lib/data.ts. */
export async function sharedSections(
  options: SharedOptions = {},
): Promise<Record<SharedSectionKey, SectionRender>> {
  const { program, allPrograms = false, homeMode = false } = options;

  const [
    site,
    programs,
    featuredPrograms,
    batches,
    timetable,
    plans,
    results,
    notices,
    faculty,
    reviews,
    gallery,
    faqs,
    stats,
  ] = await Promise.all([
    getSite(),
    getPrograms(),
    getFeaturedPrograms(),
    getBatches(),
    getTimetable(),
    getPlans(),
    getResults(),
    getNotices(),
    getTeam(),
    getTestimonials(),
    getGallery(),
    getFaqs(),
    getStats(),
  ]);

  const { ui, blocks } = site;
  const programNames = Object.fromEntries(programs.map((p) => [p.slug, p.title]));
  const pick = <T,>(all: T[], filtered: T[]) => (filtered.length > 0 ? filtered : all);

  const shownPrograms = allPrograms
    ? programs
    : program
      ? programs.filter((p) => p.slug !== program.slug).slice(0, 3)
      : featuredPrograms.length > 0
        ? featuredPrograms
        : programs.slice(0, 3);

  const shownBatches = program
    ? pick(batches, batches.filter((b) => b.program === program.slug))
    : homeMode
      ? batches.slice(0, 3)
      : batches;

  const shownSlots = program
    ? pick(timetable, timetable.filter((s) => s.program === program.slug))
    : timetable;

  const shownResults = program
    ? pick(results, results.filter((r) => r.program === program.slug))
    : results;

  const shownReviews = program
    ? pick(reviews, reviews.filter((r) => r.program === program.slug))
    : homeMode
      ? reviews.slice(0, 3)
      : reviews;

  const shownFaqs = program
    ? pick(faqs, faqs.filter((f) => f.programs?.includes(program.slug)))
    : homeMode
      ? faqs.slice(0, 4)
      : faqs;

  const shownFaculty = homeMode ? faculty.slice(0, 3) : faculty;
  const shownGallery = homeMode ? gallery.slice(0, 3) : gallery;

  return {
    notices: (ctx) => (
      <NoticesSection
        {...ctx}
        notices={notices}
        labels={ui.notices}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    stats: (ctx) => (
      <StatsSection
        {...ctx}
        copy={blocks.stats}
        stats={stats}
        sampleLabel={ui.sampleBadge}
      />
    ),
    programs: (ctx) => (
      <ProgramsSection
        {...ctx}
        copy={blocks.programs}
        programs={shownPrograms}
        allCategoriesLabel={ui.programs.allCategories}
        learnMoreLabel={ui.learnMore}
        filterable={allPrograms}
        viewAll={homeMode ? { label: ui.viewAll, href: "/programs" } : undefined}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    batches: (ctx) => (
      <BatchesSection
        {...ctx}
        copy={blocks.batches}
        batches={shownBatches}
        programNames={programNames}
        labels={{ ...ui.batches, externalLabel: ui.externalLinkSuffix }}
        viewAll={homeMode ? { label: ui.viewAll, href: "/programs" } : undefined}
      />
    ),
    timetable: (ctx) => (
      <TimetableSection
        {...ctx}
        copy={blocks.timetable}
        slots={shownSlots}
        programNames={programNames}
        labels={ui.timetable}
        viewAll={homeMode ? { label: ui.viewAll, href: "/timetable" } : undefined}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    plans: (ctx) => (
      <PlansSection
        {...ctx}
        copy={blocks.plans}
        data={plans}
        labels={ui.plans}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    results: (ctx) => (
      <ResultsSection
        {...ctx}
        copy={blocks.results}
        results={shownResults}
        programNames={programNames}
        labels={{ ...ui.results, sample: ui.sampleBadge }}
        viewAll={homeMode ? { label: ui.viewAll, href: "/results" } : undefined}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    faculty: (ctx) => (
      <FacultySection
        {...ctx}
        copy={blocks.faculty}
        faculty={shownFaculty}
        sampleLabel={ui.sampleBadge}
        viewAll={homeMode ? { label: ui.viewAll, href: "/faculty" } : undefined}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    reviews: (ctx) => (
      <ReviewsSection
        {...ctx}
        copy={blocks.reviews}
        reviews={shownReviews}
        programNames={programNames}
        sampleLabel={ui.sampleBadge}
      />
    ),
    gallery: (ctx) => (
      <GallerySection
        {...ctx}
        copy={blocks.gallery}
        items={shownGallery}
        viewAll={homeMode ? { label: ui.viewAll, href: "/gallery" } : undefined}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    faq: (ctx) => (
      <FaqSection
        {...ctx}
        copy={blocks.faq}
        faqs={shownFaqs}
        viewAll={homeMode ? { label: ui.viewAll, href: "/faq" } : undefined}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    cta: (ctx) => (
      <CtaSection
        {...ctx}
        copy={blocks.cta}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
  };
}
