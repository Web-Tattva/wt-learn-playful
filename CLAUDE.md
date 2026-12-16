# wt-learn-playful: Education, Fitness & Memberships, "Playful Illustrated"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the **Education, Fitness & Memberships** family in the **Playful Illustrated** style: bright colours, rounded bouncy shapes, Lottie mascot character, and Framer Motion (`motion` + `LazyMotion`).

Signature moment: **Illustrated playful world with Lottie characters and rounded shapes**.

The demo is a fictional preschool business ("Little Banyan Preschool", Indiranagar, Bengaluru, INR prices). Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/`, `public/lottie/`, and the theme tokens.

Frontend only. Forms and the Student/Parent Portal are UI-only with mock responses (`src/lib/forms.ts`, `src/lib/data.ts`).

Also read `AGENTS.md`: this project uses Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Niches this template suits

Any education, training, fitness, wellness, or membership business where visitors compare **programs/plans**, **batches with seats left**, **weekly timetables**, **mentors/faculty**, **results/milestones**, and book a **free trial** or **apply online**:

- **Early Years & Schools:** Preschools, Montessori centres, Daycare centres, Schools, Art classes, Music schools, Dance academies.
- **Coaching & Skill Academies:** Coaching institutes, Competitive exam classes, Tuition classes, Language institutes, Computer training, Coding academies, Skill development centres, Online educators.
- **Fitness, Sports & Memberships:** Gyms, Fitness studios, CrossFit centres, Yoga centres/studios, Meditation centres, Pilates studios, Martial arts academies, Dance fitness studios, Sports clubs/academies, Swimming pools/classes, Coworking spaces, Libraries, Tiffin services, Dairy farms.
- **Not a good fit:** One-off repair trades (plumber, electrician) or e-commerce stores — use `wt-services-simple` or a commerce template instead.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix) · next/font · zod 4 · react-hook-form · `motion` (`LazyMotion`) · `lottie-react` (`LottieLight`) · Lenis (optional) · pnpm.

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from `content/*.json` or `data/*.json`.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files directly. `data.ts` is server-only. Form submission uses `submitForm()` in `src/lib/forms.ts`.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts`. Unknown keys are errors. `pnpm validate` must pass.
4. **Keep the template generic within its family.** Nothing preschool-specific in components: preschool exists only in JSON, images, and Lottie assets.
5. **Visual values live in `src/theme/tokens.ts`** and `src/theme/fonts.ts`. Use semantic Tailwind utilities (`bg-primary`, `bg-secondary`, `bg-accent`, `bg-surface`, `font-heading`, etc.).
6. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes. Dynamic routes use `generateStaticParams` and `dynamicParams = false`.
7. **Performance budget:** Heavy effects (Lottie) go through `<HeavyEffect>` (`src/components/motion/heavy-effect.tsx`), showing a static poster first and loading only on interaction/idle when `features.lite`, `prefers-reduced-motion`, and `saveData` are off. Never use `backdrop-blur` on fixed/sticky elements.
8. **Accessibility:** One `<h1>` per page, `role="img"` on icon/star groups with `aria-label`, interactive targets >= 40px.
9. **Honest content:** Placeholder reviews, faculty, stats, results, and portal profiles carry `"sample": true` and show a visible "Sample" badge.

## Switching the colour preset and font pairing

- **Colour preset:** Edit `content/site.json` → `theme.colorPreset`:
  - `"sunshine"` (default): Warm coral-orange + sunny yellow + sky blue — ideal for preschools, art/music/dance classes, kids' academies.
  - `"meadow"`: Fresh emerald green + mint + amber — ideal for yoga, meditation, Montessori, dairy farms, outdoor sports.
  - `"berry"`: Vibrant magenta-berry + lavender + citrus — ideal for dance fitness, coding academies, pilates, coworking spaces.
  Presets live in `COLOR_PRESETS` (`src/theme/tokens.ts`) and `COLOR_PRESET_NAMES` (`src/theme/presets.ts`).
- **Font pairing:** Change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/playful` (default): Fredoka headings + Nunito body.
  - `./font-pairings/friendly`: Baloo 2 headings + Plus Jakarta Sans body.

## Sections

Every shared section is a component in `src/components/sections/` registered in `src/components/sections/registry.tsx` (`SectionList`). Each page lists its section keys in order in `content/site.json` → `pages.<page>.sections`. All sections accept `SectionBaseProps` (`id: string`, `tone?: "default" | "surface"`).

| Key | Component | Props (besides `id`, `tone`) | Data source |
| --- | --- | --- | --- |
| `notices` | `NoticesSection` | `copy`, `notices`, `labels`, `compact?`, `viewAll?`, `externalLabel?` | `data/notices.json` |
| `stats` | `StatsSection` | `copy`, `stats`, `sampleLabel` | `data/stats.json` |
| `programs` | `ProgramsSection` | `copy`, `programs`, `allCategoriesLabel`, `learnMoreLabel`, `filterable?`, `viewAll?`, `externalLabel?` | `data/programs.json` |
| `batches` | `BatchesSection` | `copy`, `batches`, `programNames`, `labels`, `viewAll?`, `externalLabel?` | `data/batches.json` |
| `timetable` | `TimetableSection` | `copy`, `slots`, `programNames`, `labels`, `viewAll?`, `externalLabel?` | `data/timetable.json` |
| `plans` | `PlansSection` | `copy`, `plans`, `labels`, `externalLabel?` | `data/plans.json` |
| `results` | `ResultsSection` | `copy`, `items`, `programNames`, `labels`, `viewAll?`, `externalLabel?` | `data/results.json` |
| `faculty` | `FacultySection` | `copy`, `members`, `sampleLabel`, `viewAll?`, `externalLabel?` | `data/team.json` |
| `reviews` | `ReviewsSection` | `copy`, `reviews`, `programNames`, `sampleLabel`, `externalLabel?` | `data/testimonials.json` |
| `gallery` | `GallerySection` | `copy`, `items`, `viewAll?`, `externalLabel?` | `data/gallery.json` |
| `faq` | `FaqSection` | `copy`, `faqs`, `viewAll?`, `externalLabel?` | `data/faqs.json` |
| `cta` | `CtaSection` | `copy` (`title`, `subtitle?`, `primary`, `secondary?`), `externalLabel` | `content/site.json` → `blocks.cta` |

Page-specific components:
- `PlayfulHero` (`/`): hero copy, highlights, `Image`, and `<HeavyEffect effect="lottie">` mascot.
- `AdmissionsForm` (`/admissions`): 4-step admission form (`program`, `batch`, child details, parent details, review & consent).
- `TrialForm` (`/trial`): free trial class booking with interactive time-slot pills.
- `PortalDashboard` (`/portal`): interactive mock Student/Parent Portal with profile switcher, attendance bar, schedule, milestones, and mock fee toggle.

## JSON files to edit when adapting to a new niche

| File | Purpose |
| --- | --- |
| `content/site.json` | Brand name, contact, nav, footer, SEO, feature flags, `theme.colorPreset`, section headings (`blocks`), page configs (`pages`), UI labels (`ui`). |
| `content/legal.json` | Privacy, terms, and refund templates using `{{placeholders}}`. |
| `data/programs.json` | Programs/courses/plans (each gets a detail page at `/programs/<slug>/`). |
| `data/batches.json` | Upcoming batches with `totalSeats`, `seatsLeft`, `startDate`, `mentor`. |
| `data/timetable.json` | Mon–Sat weekly schedule slots (`day`, `time`, `program`, `activity`, `room`, `mentor`). |
| `data/plans.json` | Comparison table rows and plan columns (`Morning`, `Full-Day`, `Club`, etc.). |
| `data/results.json` | Student/member milestones or transformations (`sample: true` in demo). |
| `data/notices.json` | Announcements, circulars, events, holidays (`pinned` items show in the home ticker). |
| `data/team.json` | Educators, trainers, or mentors (`sample: true` in demo). |
| `data/testimonials.json` | Parent/member reviews (`sample: true` in demo). |
| `data/faqs.json` | Frequently asked questions (optionally tagged to `programs`). |
| `data/gallery.json` | Campus/facility photo gallery items. |
| `data/stats.json` | Animated counter stats (`numericTarget`, `suffix`, `icon`, `sample: true`). |
| `data/portal.json` | Sample student/member portal profiles (`sample: true` in demo). |

## Commands

```bash
pnpm validate     # Validate all JSON against Zod schemas + cross-file checks
pnpm lint         # ESLint
pnpm typecheck    # Next typegen + tsc --noEmit
pnpm check        # validate + lint + typecheck
pnpm build        # validate + static export to out/ + postbuild
pnpm preview      # Serve out/ locally
pnpm images       # Optimise JPG/PNG in public/images/ to WebP
```
