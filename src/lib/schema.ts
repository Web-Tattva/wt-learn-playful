/**
 * zod schemas for every content file (content/*.json, data/*.json) and for form input.
 *
 * - Objects are strict: an unknown or misspelled key is an error, not silently ignored.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 *
 * This file is imported by client components (forms), so keep it free of
 * heavy imports: only zod and plain string lists.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

/** Internal path ("/about"), in-page anchor ("#contact"), or absolute http(s)/mailto/tel URL. */
export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

/** Image path in /public (starts with "/") or an absolute https URL. */
export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export const daySchema = z.enum(DAYS);

export const TIMETABLE_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const timetableDaySchema = z.enum(TIMETABLE_DAYS);

export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const SHARED_SECTION_KEYS = [
  "notices",
  "stats",
  "programs",
  "batches",
  "timetable",
  "plans",
  "results",
  "faculty",
  "reviews",
  "gallery",
  "faq",
  "cta",
] as const;

export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  title: text,
  subtitle: text.optional(),
});

const sharedSectionsOrder = z.array(z.enum(SHARED_SECTION_KEYS));

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(),
  city: text,
  region: text,
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  backToPrograms: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  contactInfo: z.strictObject({
    phone: text,
    email: text,
    address: text,
    hours: text,
    closed: text,
  }),
  days: z.strictObject({
    Mo: text,
    Tu: text,
    We: text,
    Th: text,
    Fr: text,
    Sa: text,
    Su: text,
  }),
  map: z.strictObject({
    load: text,
    note: text,
    iframeTitle: text,
  }),
  video: z.strictObject({
    play: text,
  }),
  cookie: z.strictObject({
    message: text,
    accept: text,
    decline: text,
    policyLink: text,
  }),
  notices: z.strictObject({
    tickerLabel: text,
    pauseTicker: text,
    playTicker: text,
    viewAll: text,
    pinned: text,
  }),
  programs: z.strictObject({
    allCategories: text,
    ageLabel: text,
    durationLabel: text,
    ratioLabel: text,
    feeLabel: text,
    bookTrial: text,
    applyNow: text,
  }),
  batches: z.strictObject({
    seatsLeft: text,
    lastSeats: text,
    full: text,
    starts: text,
    mentor: text,
    enrollCta: text,
  }),
  timetable: z.strictObject({
    allDays: text,
    allPrograms: text,
    empty: text,
    roomLabel: text,
  }),
  plans: z.strictObject({
    recommended: text,
    featureHeader: text,
  }),
  results: z.strictObject({
    previous: text,
    next: text,
    slideOf: text,
  }),
  admissions: z.strictObject({
    steps: z.array(text).length(4),
    nextStep: text,
    prevStep: text,
    submit: text,
    submitting: text,
    referenceLabel: text,
    successTitle: text,
    successMessage: text,
    newApplication: text,
    fields: z.strictObject({
      program: text,
      batch: text,
      studentName: text,
      studentAge: text,
      parentName: text,
      phone: text,
      email: text,
      notes: text,
      consent: text,
    }),
    reviewHeading: text,
  }),
  trial: z.strictObject({
    selectProgram: text,
    selectDate: text,
    selectSlot: text,
    slots: z.array(text).min(2),
    studentName: text,
    parentName: text,
    phone: text,
    email: text,
    consent: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    referenceLabel: text,
    bookAnother: text,
  }),
  portal: z.strictObject({
    switchProfile: text,
    attendanceLabel: text,
    batchLabel: text,
    mentorLabel: text,
    feeStatusLabel: text,
    nextDueLabel: text,
    scheduleHeading: text,
    milestonesHeading: text,
    noticesHeading: text,
    payFeeCta: text,
    payFeeDone: text,
  }),
  form: z.strictObject({
    labels: z.strictObject({
      name: text,
      phone: text,
      email: text,
      service: text,
      message: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      name: z.string(),
      phone: z.string(),
      email: z.string(),
      message: z.string(),
    }),
    optional: text,
    selectService: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    errorMessage: text,
    errors: z.strictObject({
      required: text,
      invalidEmail: text,
      invalidPhone: text,
      tooShort: text,
      tooLong: text,
      consent: text,
    }),
  }),
  footer: z.strictObject({
    contact: text,
    legal: text,
    followUs: text,
    gstin: text,
  }),
  legal: z.strictObject({
    lastUpdated: text,
  }),
  notFound: z.strictObject({
    code: text,
    title: text,
    message: text,
    cta: text,
  }),
});

const blocksSchema = z.strictObject({
  notices: sectionCopySchema,
  stats: sectionCopySchema,
  programs: sectionCopySchema,
  batches: sectionCopySchema,
  timetable: sectionCopySchema,
  plans: sectionCopySchema,
  results: sectionCopySchema,
  faculty: sectionCopySchema,
  reviews: sectionCopySchema,
  gallery: sectionCopySchema,
  faq: sectionCopySchema,
  cta: z.strictObject({
    title: text,
    subtitle: text.optional(),
    primary: linkSchema,
    secondary: linkSchema.optional(),
  }),
});

const pagesSchema = z.strictObject({
  home: z.strictObject({
    seo: pageSeoSchema,
    hero: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text,
      primaryCta: linkSchema,
      secondaryCta: linkSchema.optional(),
      highlights: z.array(text).max(4),
      image: imageSchema,
      lottieSrc: text.optional(),
      lottieLabel: text.optional(),
      badgeText: text.optional(),
    }),
    sections: sharedSectionsOrder,
  }),
  programs: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sharedSectionsOrder,
    detail: z.strictObject({
      syllabusTitle: text,
      featuresTitle: text,
      batchesTitle: text,
      ctaTitle: text,
      ctaSubtitle: text.optional(),
    }),
  }),
  timetable: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sharedSectionsOrder,
  }),
  faculty: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sharedSectionsOrder,
  }),
  results: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sharedSectionsOrder,
  }),
  admissions: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    form: sectionCopySchema,
    sections: sharedSectionsOrder,
  }),
  trial: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    form: sectionCopySchema,
    sections: sharedSectionsOrder,
  }),
  notices: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sharedSectionsOrder,
  }),
  gallery: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sharedSectionsOrder,
  }),
  faq: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sharedSectionsOrder,
  }),
  contact: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    form: sectionCopySchema,
    info: sectionCopySchema,
    map: sectionCopySchema,
    sections: sharedSectionsOrder,
  }),
  portal: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    demoBanner: text,
  }),
});

export const siteSchema = z.strictObject({
  url: z
    .url({ protocol: /^https?$/ })
    .refine((v) => !v.endsWith("/"), "No trailing slash, e.g. https://example.com"),
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, "e.g. en or en-IN"),
  business: z.strictObject({
    name: text,
    legalName: text,
    tagline: text,
    description: text.max(500),
    category: z.enum(BUSINESS_CATEGORIES),
    schemaType: text.optional(),
    foundedYear: z.number().int().min(1800).max(2100).optional(),
    priceRange: text.optional(),
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
    whatsapp: z.string().regex(/^\d{8,15}$/, "Digits only incl. country code, no +"),
    whatsappMessage: text,
    email: z.email(),
    address: addressSchema,
    geo: z.strictObject({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    hours: z.array(hoursSchema),
    hoursNote: text.optional(),
  }),
  social: z.array(
    z.strictObject({
      platform: z.enum(SOCIAL_PLATFORMS),
      url: z.url({ protocol: /^https$/ }),
      label: text,
    }),
  ),
  youtube: z.strictObject({
    channelUrl: z.url({ protocol: /^https$/ }).optional(),
    featuredVideoId: z
      .string()
      .regex(/^[\w-]{11}$/, "11-character YouTube video id")
      .optional(),
    featuredVideoTitle: text.optional(),
  }),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1).max(8),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    about: text,
    columns: z.array(z.strictObject({ title: text, links: z.array(linkSchema).min(1) })).max(3),
    copyright: text,
  }),
  seo: z.strictObject({
    titleTemplate: text.refine((v) => v.includes("%s"), "Must contain %s"),
    defaultTitle: text,
    description: text.max(300),
    keywords: z.array(text),
    twitterHandle: z
      .string()
      .regex(/^@\w{1,15}$/, "e.g. @business")
      .optional(),
    noindex: z.boolean(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    legalPages: z.strictObject({
      privacy: z.boolean(),
      terms: z.boolean(),
      refund: z.boolean(),
      shipping: z.boolean(),
    }),
    legalLastUpdated: z.iso.date(),
    jurisdiction: text,
    gstin: text.optional(),
    grievanceOfficer: z
      .strictObject({
        name: text,
        email: z.email(),
      })
      .optional(),
  }),
  features: z.strictObject({
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    themeToggle: z.boolean(),
  }),
  theme: z.strictObject({
    defaultMode: z.enum(["light", "dark", "system"]),
    colorPreset: z.enum(COLOR_PRESET_NAMES),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  blocks: blocksSchema,
  pages: pagesSchema,
  ui: uiSchema,
});

export type Site = z.infer<typeof siteSchema>;
export type UiStrings = Site["ui"];
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Day = z.infer<typeof daySchema>;
export type TimetableDay = z.infer<typeof timetableDaySchema>;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

const sample = z.boolean();

export const programSchema = z.strictObject({
  slug,
  title: text,
  category: text,
  ageGroup: text,
  duration: text,
  ratio: text,
  summary: text.max(200),
  description: z.array(text).min(1),
  icon: iconName,
  image: imageSchema.optional(),
  features: z.array(text),
  syllabus: z.array(
    z.strictObject({
      module: text,
      topics: z.array(text).min(1),
    }),
  ),
  fee: text,
  registrationFee: text.optional(),
  featured: z.boolean(),
  seo: pageSeoSchema.optional(),
});

export const batchSchema = z.strictObject({
  id: slug,
  program: slug,
  name: text,
  days: text,
  time: text,
  startDate: text,
  totalSeats: z.number().int().positive(),
  seatsLeft: z.number().int().min(0),
  mentor: text,
});

export const timetableSlotSchema = z.strictObject({
  id: slug,
  day: timetableDaySchema,
  time: text,
  program: slug,
  activity: text,
  room: text,
  mentor: text,
});

export const planRowSchema = z.strictObject({
  key: text,
  label: text,
});

export const planSchema = z.strictObject({
  slug,
  name: text,
  badge: text.optional(),
  price: text,
  period: text,
  highlight: z.boolean(),
  summary: text,
  ctaLabel: text,
  ctaHref: href,
  values: z.record(z.string(), text),
});

export const plansDataSchema = z.strictObject({
  rows: z.array(planRowSchema).min(1),
  plans: z.array(planSchema).min(1),
});

export const resultItemSchema = z.strictObject({
  id: slug,
  title: text,
  program: slug,
  achievement: text,
  metric: text,
  quote: text,
  year: text,
  icon: iconName,
  sample,
});

export const noticeSchema = z.strictObject({
  id: slug,
  title: text,
  date: z.iso.date(),
  category: z.enum(["Admissions", "Event", "Holiday", "Circular"]),
  pinned: z.boolean(),
  summary: text,
  href: href.optional(),
});

export const teamMemberSchema = z.strictObject({
  name: text,
  role: text,
  qualification: text.optional(),
  experience: text.optional(),
  bio: text.optional(),
  image: imageSchema.optional(),
  sample,
});

export const testimonialSchema = z.strictObject({
  name: text,
  location: text.optional(),
  program: slug.optional(),
  quote: text,
  rating: z.number().int().min(1).max(5),
  sample,
});

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
  category: text.optional(),
  programs: z.array(slug).optional(),
});

export const galleryItemSchema = imageSchema.extend({
  caption: text.optional(),
  category: text.optional(),
});

export const statSchema = z.strictObject({
  value: text,
  numericTarget: z.number().nonnegative().optional(),
  suffix: z.string().optional(),
  label: text,
  icon: iconName.optional(),
  sample,
});

export const portalProfileSchema = z.strictObject({
  id: slug,
  studentName: text,
  parentName: text,
  program: slug,
  batchName: text,
  mentor: text,
  attendancePercent: z.number().min(0).max(100),
  feeStatus: z.enum(["Paid", "Due"]),
  feeAmount: text,
  nextDueDate: text,
  milestones: z.array(
    z.strictObject({
      title: text,
      status: z.enum(["Achieved", "In Progress"]),
      note: text,
    }),
  ),
  sample,
});

export const programsSchema = z.array(programSchema);
export const batchesSchema = z.array(batchSchema);
export const timetableSchema = z.array(timetableSlotSchema);
export const resultsSchema = z.array(resultItemSchema);
export const noticesSchema = z.array(noticeSchema);
export const teamSchema = z.array(teamMemberSchema);
export const testimonialsSchema = z.array(testimonialSchema);
export const faqsSchema = z.array(faqSchema);
export const gallerySchema = z.array(galleryItemSchema);
export const statsSchema = z.array(statSchema);
export const portalSchema = z.array(portalProfileSchema);

export type Program = z.infer<typeof programSchema>;
export type Batch = z.infer<typeof batchSchema>;
export type TimetableSlot = z.infer<typeof timetableSlotSchema>;
export type PlansData = z.infer<typeof plansDataSchema>;
export type ResultItem = z.infer<typeof resultItemSchema>;
export type Notice = z.infer<typeof noticeSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type Stat = z.infer<typeof statSchema>;
export type PortalProfile = z.infer<typeof portalProfileSchema>;

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

export const LEGAL_KEYS = ["privacy", "terms", "refund", "shipping"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const legalSchema = z.strictObject({
  pages: z
    .array(
      z.strictObject({
        key: z.enum(LEGAL_KEYS),
        slug,
        title: text,
        description: text.max(300),
        intro: z.array(text),
        sections: z
          .array(
            z.strictObject({
              heading: text,
              paragraphs: z.array(text).default([]),
              list: z.array(text).default([]),
            }),
          )
          .min(1),
      }),
    )
    .refine(
      (pages) => LEGAL_KEYS.every((k) => pages.filter((p) => p.key === k).length === 1),
      `Exactly one page per key: ${LEGAL_KEYS.join(", ")}`,
    ),
});

export type Legal = z.infer<typeof legalSchema>;
export type LegalPage = Legal["pages"][number];

/* -------------------------------------------------------------------------- */
/* Forms                                                                      */
/* -------------------------------------------------------------------------- */

export type FormErrorCode = keyof UiStrings["form"]["errors"];
const err = (code: FormErrorCode) => ({ error: code });

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone")),
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  service: z.string().max(120, err("tooLong")),
  message: z.string().trim().min(1, err("required")).min(10, err("tooShort")).max(2000, err("tooLong")),
  consent: z.boolean().refine((v) => v, err("consent")),
  company: z.string().max(0).optional(),
});

export const admissionsFormSchema = z.object({
  program: z.string().min(1, err("required")),
  batch: z.string().min(1, err("required")),
  studentName: z.string().trim().min(2, err("tooShort")).max(80, err("tooLong")),
  studentAge: z.string().trim().min(1, err("required")).max(30, err("tooLong")),
  parentName: z.string().trim().min(2, err("tooShort")).max(80, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone")),
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  notes: z.string().max(1000, err("tooLong")).optional(),
  consent: z.boolean().refine((v) => v, err("consent")),
  company: z.string().max(0).optional(),
});

export const trialFormSchema = z.object({
  program: z.string().min(1, err("required")),
  date: z.string().min(1, err("required")),
  slot: z.string().min(1, err("required")),
  studentName: z.string().trim().min(2, err("tooShort")).max(80, err("tooLong")),
  parentName: z.string().trim().min(2, err("tooShort")).max(80, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone")),
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  consent: z.boolean().refine((v) => v, err("consent")),
  company: z.string().max(0).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;
export type AdmissionsFormInput = z.input<typeof admissionsFormSchema>;
export type TrialFormInput = z.input<typeof trialFormSchema>;

export type FormKind = "contact" | "admissions" | "trial";
export type SubmitFormResult =
  | { ok: true; referenceId?: string }
  | { ok: false; error: "invalid" | "network" };
