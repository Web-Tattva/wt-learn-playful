# wt-learn-playful

Web Tattva foundation template for the **Education, Fitness & Memberships** family in the **Playful Illustrated** style (demo niche: **Preschools** — *Little Banyan Preschool, Bengaluru*).

- **Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui · `next/font` · Zod 4 · `react-hook-form` · `motion` (`LazyMotion`) · `lottie-react` · `pnpm`
- **Signature Moment:** Illustrated playful world with a deferred Lottie sun mascot (`<HeavyEffect>`), rounded bouncy shapes, and interactive family blocks (Notice Ticker, Batch Seats Left, Timetable Grid, Plan Comparison Table, Results Carousel, Animated Counters, 4-step Admissions Form, Free Trial Booking, and Mock Parent/Student Portal).

## Screenshots

### Desktop (1440×900)
![Desktop view of Little Banyan Preschool](docs/screenshots/desktop.png)

### Mobile (360×800)
![Mobile view of Little Banyan Preschool](docs/screenshots/mobile.png)

### Key Interaction (Parent & Student Portal Profile Switcher)
![Interactive Parent & Student Portal](docs/screenshots/interaction.png)

## Pages Included

- `/` — Home (PlayfulHero + Lottie mascot, Notice Ticker, Animated Counters, Featured Programs, Open Batches, Plan Comparison, Results Carousel, Parent Reviews, FAQ, CTA)
- `/programs` & `/programs/[slug]` — Programs index with category filter pills & detail pages (syllabus, features, batches, fees)
- `/timetable` — Filterable Monday–Saturday timetable grid
- `/faculty` — Educators & mentors directory
- `/results` — Learner milestones & transformations carousel
- `/admissions` — 4-step online admissions form (UI-only)
- `/trial` — Free trial class booking with interactive time-slot pills (UI-only)
- `/notices` — Campus notices, events & circulars
- `/gallery` — Campus photo gallery with lightbox modal
- `/faq` — Parent FAQs with JSON-LD `FAQPage`
- `/contact` — Contact form, campus hours & click-to-load Google Map
- `/portal` — Mock Parent & Student Portal dashboard (profile switcher, attendance, schedule, milestones, demo fee toggle)
- `/legal/[slug]` — Privacy Policy, Terms & Conditions, Refund Policy

## Adapting to a New Niche

See [CLAUDE.md](CLAUDE.md) for the full guide on switching colour presets (`sunshine`, `meadow`, `berry`), font pairings (`playful`, `friendly`), section order, and editing `content/*.json` + `data/*.json`.

## Commands

```bash
pnpm install
pnpm dev          # Start dev server
pnpm check        # Run validate + lint + typecheck
pnpm build        # Validate + static export to out/
pnpm preview      # Serve out/ locally
```

## Credits

See [docs/CREDITS.md](docs/CREDITS.md) and [images.md](images.md).
