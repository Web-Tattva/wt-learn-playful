/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error. Runs before every build.
 *
 * "Live mode" = demoBadge.enabled is false (a real client site). Live mode adds checks
 * that block shipping placeholder content (sample reviews, example.com, ...).
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { STATIC_ROUTES } from "../src/lib/routes";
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
  type ImageData,
} from "../src/lib/schema";
import { fillTemplate } from "../src/lib/template";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const programs = load("data/programs.json", programsSchema);
const batches = load("data/batches.json", batchesSchema);
const timetable = load("data/timetable.json", timetableSchema);
const plans = load("data/plans.json", plansDataSchema);
const results = load("data/results.json", resultsSchema);
const notices = load("data/notices.json", noticesSchema);
const team = load("data/team.json", teamSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const faqs = load("data/faqs.json", faqsSchema);
const gallery = load("data/gallery.json", gallerySchema);
const stats = load("data/stats.json", statsSchema);
const portal = load("data/portal.json", portalSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (
  site &&
  legal &&
  programs &&
  batches &&
  timetable &&
  plans &&
  results &&
  notices &&
  team &&
  testimonials &&
  faqs &&
  gallery &&
  stats &&
  portal
) {
  const live = !site.demoBadge.enabled;

  // Slugs and uniqueness
  for (const slug of duplicates(programs.map((p) => p.slug))) {
    errors.push(`data/programs.json: duplicate slug "${slug}"`);
  }
  for (const id of duplicates(batches.map((b) => b.id))) {
    errors.push(`data/batches.json: duplicate id "${id}"`);
  }
  for (const id of duplicates(timetable.map((t) => t.id))) {
    errors.push(`data/timetable.json: duplicate id "${id}"`);
  }
  for (const slug of duplicates(plans.plans.map((p) => p.slug))) {
    errors.push(`data/plans.json: duplicate slug "${slug}"`);
  }
  for (const id of duplicates(results.map((r) => r.id))) {
    errors.push(`data/results.json: duplicate id "${id}"`);
  }
  for (const id of duplicates(notices.map((n) => n.id))) {
    errors.push(`data/notices.json: duplicate id "${id}"`);
  }
  for (const id of duplicates(portal.map((p) => p.id))) {
    errors.push(`data/portal.json: duplicate id "${id}"`);
  }
  for (const slug of duplicates(legal.pages.map((p) => p.slug))) {
    errors.push(`content/legal.json: duplicate slug "${slug}"`);
  }
  for (const src of duplicates(gallery.map((g) => g.src))) {
    warnings.push(`data/gallery.json: image used twice "${src}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  // Program slug cross-references
  const programSlugs = new Set(programs.map((p) => p.slug));
  for (const b of batches) {
    if (!programSlugs.has(b.program)) {
      errors.push(`data/batches.json (${b.id}): unknown program "${b.program}"`);
    }
    if (b.seatsLeft > b.totalSeats) {
      errors.push(`data/batches.json (${b.id}): seatsLeft (${b.seatsLeft}) > totalSeats (${b.totalSeats})`);
    }
  }
  for (const slot of timetable) {
    if (!programSlugs.has(slot.program)) {
      errors.push(`data/timetable.json (${slot.id}): unknown program "${slot.program}"`);
    }
  }
  for (const res of results) {
    if (!programSlugs.has(res.program)) {
      errors.push(`data/results.json (${res.id}): unknown program "${res.program}"`);
    }
  }
  for (const profile of portal) {
    if (!programSlugs.has(profile.program)) {
      errors.push(`data/portal.json (${profile.id}): unknown program "${profile.program}"`);
    }
  }

  // Internal links must point at real pages
  const enabledLegal = legal.pages.filter((p) => site.compliance.legalPages[p.key]);
  const knownRoutes = new Set<string>([
    ...STATIC_ROUTES,
    ...programs.map((p) => `/programs/${p.slug}`),
    ...enabledLegal.map((p) => `/legal/${p.slug}`),
  ]);
  const normalize = (href: string) => {
    const path = href.split(/[?#]/)[0] ?? "/";
    return path === "/" ? "/" : path.replace(/\/+$/, "");
  };
  const links = [
    ...site.nav.main.map((l) => ["nav.main", l.href] as const),
    ["nav.cta", site.nav.cta.href] as const,
    ...site.footer.columns.flatMap((c) => c.links.map((l) => [`footer.columns "${c.title}"`, l.href] as const)),
    ["pages.home.hero.primaryCta", site.pages.home.hero.primaryCta.href] as const,
    ...(site.pages.home.hero.secondaryCta
      ? [["pages.home.hero.secondaryCta", site.pages.home.hero.secondaryCta.href] as const]
      : []),
    ["blocks.cta.primary", site.blocks.cta.primary.href] as const,
    ...(site.blocks.cta.secondary ? [["blocks.cta.secondary", site.blocks.cta.secondary.href] as const] : []),
  ];
  for (const [where, href] of links) {
    if (href.startsWith("/") && !knownRoutes.has(normalize(href))) {
      errors.push(
        `content/site.json ${where}: "${href}" is not a page. Known pages: ${[...knownRoutes].join(", ")} (add new pages to src/lib/routes.ts)`,
      );
    }
  }

  // Legal placeholders must all resolve
  const a = site.contact.address;
  const vars: Record<string, string> = {
    url: site.url,
    year: "2000",
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address: [a.street, a.locality, a.city].join(", "),
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": "x",
    "grievance.email": "x",
  };
  for (const page of legal.pages) {
    const texts = [
      page.title,
      page.description,
      ...page.intro,
      ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...s.list]),
    ];
    for (const text of texts) {
      try {
        fillTemplate(text, vars, `content/legal.json (${page.key})`);
      } catch (error) {
        errors.push((error as Error).message);
      }
    }
  }

  // Images & Lottie assets exist in /public
  checkImage("content/site.json business.logo", site.business.logo);
  checkImage("content/site.json pages.home.hero.image", site.pages.home.hero.image);
  if (site.pages.home.hero.lottieSrc?.startsWith("/")) {
    if (!existsSync(join(root, "public", site.pages.home.hero.lottieSrc))) {
      errors.push(`content/site.json pages.home.hero.lottieSrc: file not found in /public: ${site.pages.home.hero.lottieSrc}`);
    }
  }
  programs.forEach((p) => checkImage(`data/programs.json (${p.slug})`, p.image));
  team.forEach((t) => checkImage(`data/team.json (${t.name})`, t.image));
  gallery.forEach((g) => checkImage("data/gallery.json", g));

  // Opening hours sanity
  site.contact.hours.forEach((h, i) => {
    if (h.opens === h.closes) {
      errors.push(`content/site.json contact.hours[${i}]: opens and closes are both ${h.opens}`);
    } else if (h.opens > h.closes) {
      warnings.push(
        `content/site.json contact.hours[${i}]: closes (${h.closes}) before opens (${h.opens}); treated as closing after midnight.`,
      );
    }
  });

  // SEO length hints
  const seoPages = [
    ["seo", site.seo.defaultTitle, site.seo.description],
    ...Object.entries(site.pages).map(([key, p]) => [`pages.${key}.seo`, p.seo.title, p.seo.description]),
  ] as const;
  for (const [where, title, description] of seoPages) {
    if (title.length > 60) warnings.push(`content/site.json ${where}: title is ${title.length} chars (aim for <= 60)`);
    if (description.length > 160) {
      warnings.push(`content/site.json ${where}: description is ${description.length} chars (aim for <= 160)`);
    }
  }

  // Live-site guard rails
  const samples = [
    ...testimonials.filter((t) => t.sample).map((t) => `testimonial "${t.name}"`),
    ...team.filter((t) => t.sample).map((t) => `team member "${t.name}"`),
    ...stats.filter((s) => s.sample).map((s) => `stat "${s.label}"`),
    ...results.filter((r) => r.sample).map((r) => `result "${r.title}"`),
    ...portal.filter((p) => p.sample).map((p) => `portal profile "${p.studentName}"`),
  ];
  const placeholders = [
    site.url.includes("example.com") && "url uses example.com",
    site.contact.email.endsWith("@example.com") && "contact.email uses example.com",
    site.contact.phone.includes("98765 43210") && "contact.phone is the sample number",
  ].filter(Boolean) as string[];

  if (live) {
    for (const s of samples) errors.push(`Live site (demoBadge.enabled=false) still has sample ${s}. Replace it or remove it.`);
    for (const p of placeholders) errors.push(`Live site (demoBadge.enabled=false): ${p}.`);
    if (site.seo.noindex) warnings.push("Live site has seo.noindex=true: search engines will not index it.");
  } else if (samples.length || placeholders.length) {
    warnings.push(
      `Demo mode: ${samples.length} sample item(s) and ${placeholders.length} placeholder value(s) present. They become errors when demoBadge.enabled is false.`,
    );
  }
}

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✖ ${e}`);
  console.error(`\nContent validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`✔ Content is valid${warnings.length ? ` (${warnings.length} warning(s))` : ""}.`);
