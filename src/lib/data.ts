/**
 * Data access layer. THE ONLY place that knows where content comes from.
 *
 * Today every function reads local JSON (content/*.json, data/*.json) and validates it
 * with the zod schemas in ./schema.ts. Later a backend can replace the bodies of these
 * functions (fetch from an API/CMS/DB) without touching any page or component,
 * as long as the return types stay the same.
 *
 * Rules:
 * - Pages and components never import JSON directly. They call these functions.
 * - Every getter is async, even though JSON is synchronous today.
 * - Server-only. Never import this file from a client component.
 */
import { z } from "zod";

import {
  batchesSchema,
  faqsSchema,
  gallerySchema,
  legalSchema,
  noticesSchema,
  plansDataSchema,
  portalSchema,
  programsSchema,
  resultsSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  timetableSchema,
  type Batch,
  type Faq,
  type GalleryItem,
  type LegalKey,
  type LegalPage,
  type Notice,
  type PlansData,
  type PortalProfile,
  type Program,
  type ResultItem,
  type Site,
  type Stat,
  type TeamMember,
  type Testimonial,
  type TimetableSlot,
  type UiStrings,
} from "./schema";
import { fillTemplate } from "./template";

function parse<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

function once<T>(load: () => Promise<T>): () => Promise<T> {
  let cached: Promise<T> | undefined;
  return () => {
    cached ??= load().catch((error: unknown) => {
      cached = undefined;
      throw error;
    });
    return cached;
  };
}

const loadSite = once(async () =>
  parse("content/site.json", siteSchema, (await import("@content/site.json")).default),
);
const loadLegal = once(async () =>
  parse("content/legal.json", legalSchema, (await import("@content/legal.json")).default),
);
const loadPrograms = once(async () =>
  parse("data/programs.json", programsSchema, (await import("@data/programs.json")).default),
);
const loadBatches = once(async () =>
  parse("data/batches.json", batchesSchema, (await import("@data/batches.json")).default),
);
const loadTimetable = once(async () =>
  parse("data/timetable.json", timetableSchema, (await import("@data/timetable.json")).default),
);
const loadPlans = once(async () =>
  parse("data/plans.json", plansDataSchema, (await import("@data/plans.json")).default),
);
const loadResults = once(async () =>
  parse("data/results.json", resultsSchema, (await import("@data/results.json")).default),
);
const loadNotices = once(async () =>
  parse("data/notices.json", noticesSchema, (await import("@data/notices.json")).default),
);
const loadPortal = once(async () =>
  parse("data/portal.json", portalSchema, (await import("@data/portal.json")).default),
);
const loadTeam = once(async () =>
  parse("data/team.json", teamSchema, (await import("@data/team.json")).default),
);
const loadTestimonials = once(async () =>
  parse("data/testimonials.json", testimonialsSchema, (await import("@data/testimonials.json")).default),
);
const loadFaqs = once(async () =>
  parse("data/faqs.json", faqsSchema, (await import("@data/faqs.json")).default),
);
const loadGallery = once(async () =>
  parse("data/gallery.json", gallerySchema, (await import("@data/gallery.json")).default),
);
const loadStats = once(async () =>
  parse("data/stats.json", statsSchema, (await import("@data/stats.json")).default),
);

/* -------------------------------------------------------------------------- */
/* Site                                                                       */
/* -------------------------------------------------------------------------- */

export async function getSite(): Promise<Site> {
  return loadSite();
}

export async function getUi(): Promise<UiStrings> {
  return (await loadSite()).ui;
}

export async function getPage<K extends keyof Site["pages"]>(key: K): Promise<Site["pages"][K]> {
  return (await loadSite()).pages[key];
}

export async function getTemplateVars(): Promise<Record<string, string>> {
  const site = await loadSite();
  const a = site.contact.address;
  const address = [a.street, a.locality, `${a.city} ${a.postalCode}`, a.region, a.country]
    .filter(Boolean)
    .join(", ");
  return {
    url: site.url,
    year: String(new Date().getFullYear()),
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
}

/* -------------------------------------------------------------------------- */
/* Collections                                                                */
/* -------------------------------------------------------------------------- */

export async function getPrograms(): Promise<Program[]> {
  return loadPrograms();
}

export async function getFeaturedPrograms(): Promise<Program[]> {
  return (await loadPrograms()).filter((p) => p.featured);
}

export async function getProgram(slug: string): Promise<Program | undefined> {
  return (await loadPrograms()).find((p) => p.slug === slug);
}

export async function getBatches(): Promise<Batch[]> {
  return loadBatches();
}

export async function getTimetable(): Promise<TimetableSlot[]> {
  return loadTimetable();
}

export async function getPlans(): Promise<PlansData> {
  return loadPlans();
}

export async function getResults(): Promise<ResultItem[]> {
  return loadResults();
}

export async function getNotices(): Promise<Notice[]> {
  return loadNotices();
}

export async function getPortalProfiles(): Promise<PortalProfile[]> {
  return loadPortal();
}

export async function getTeam(): Promise<TeamMember[]> {
  return loadTeam();
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return loadTestimonials();
}

export async function getFaqs(): Promise<Faq[]> {
  return loadFaqs();
}

export async function getGallery(): Promise<GalleryItem[]> {
  return loadGallery();
}

export async function getStats(): Promise<Stat[]> {
  return loadStats();
}

type SluggedCollections = {
  programs: Program;
};

const itemResolvers: {
  [C in keyof SluggedCollections]: (slug: string) => Promise<SluggedCollections[C] | undefined>;
} = {
  programs: getProgram,
};

export async function getItem<C extends keyof SluggedCollections>(
  collection: C,
  slug: string,
): Promise<SluggedCollections[C] | undefined> {
  const resolve: (slug: string) => Promise<SluggedCollections[C] | undefined> = itemResolvers[collection];
  return resolve(slug);
}

/* -------------------------------------------------------------------------- */
/* Legal pages                                                                */
/* -------------------------------------------------------------------------- */

function fillLegalPage(page: LegalPage, vars: Record<string, string>): LegalPage {
  const fill = (s: string) => fillTemplate(s, vars, `content/legal.json (${page.key})`);
  return {
    ...page,
    title: fill(page.title),
    description: fill(page.description),
    intro: page.intro.map(fill),
    sections: page.sections.map((section) => ({
      heading: fill(section.heading),
      paragraphs: section.paragraphs.map(fill),
      list: section.list.map(fill),
    })),
  };
}

export async function getLegalPages(): Promise<LegalPage[]> {
  const [site, legal, vars] = await Promise.all([loadSite(), loadLegal(), getTemplateVars()]);
  const enabled = site.compliance.legalPages;
  return legal.pages
    .filter((page) => enabled[page.key as LegalKey])
    .map((page) => fillLegalPage(page, vars));
}

export async function getLegalPage(slug: string): Promise<LegalPage | undefined> {
  return (await getLegalPages()).find((p) => p.slug === slug);
}
