import { HeavyEffect } from "@/components/motion/heavy-effect";
import { Badge, Button, Icon, Image, Section, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

type PlayfulHeroProps = {
  hero: Site["pages"]["home"]["hero"];
  externalLabel: string;
};

/**
 * Signature hero for Playful Illustrated:
 * - No <Reveal> or blocking animations above the fold (fast LCP).
 * - Crisp WebP illustration as primary visual + rounded playful shapes.
 * - Optional Lottie character badge loaded through <HeavyEffect> with static SVG poster.
 */
export function PlayfulHero({ hero, externalLabel }: PlayfulHeroProps) {
  const posterSun = (
    <div
      className="flex size-20 items-center justify-center rounded-full bg-secondary shadow-md ring-4 ring-background sm:size-24"
      aria-hidden="true"
    >
      <Icon name="sun" className="size-10 text-primary sm:size-12" />
    </div>
  );

  return (
    <Section size="sm" className="relative overflow-hidden bg-surface/60 pt-8 pb-12 sm:pt-12 sm:pb-16">
      {/* Decorative rounded shapes (pure CSS, zero layout shift) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 size-72 rounded-full bg-secondary/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-accent/70"
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-6">
          {hero.eyebrow ? (
            <Badge className="max-w-full whitespace-normal rounded-full bg-secondary px-4 py-1.5 text-left text-xs font-bold tracking-wide text-secondary-foreground uppercase">
              <Icon name="sparkles" className="mr-1.5 size-3.5 text-primary" />
              {hero.eyebrow}
            </Badge>
          ) : null}

          <h1 className="font-heading text-4xl leading-[1.1] font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
            {hero.title}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-base font-bold shadow-md">
              <SmartLink href={hero.primaryCta.href} externalLabel={externalLabel}>
                {hero.primaryCta.label}
                <Icon name="arrow-right" className="size-4" />
              </SmartLink>
            </Button>

            {hero.secondaryCta ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-2 bg-background px-7 text-base font-bold"
              >
                <SmartLink href={hero.secondaryCta.href} externalLabel={externalLabel}>
                  {hero.secondaryCta.label}
                </SmartLink>
              </Button>
            ) : null}
          </div>

          {hero.highlights.length > 0 ? (
            <ul className="flex flex-wrap gap-2.5 pt-2">
              {hero.highlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3.5 py-1.5 text-xs font-bold text-foreground shadow-xs"
                >
                  <Icon name="circle-check" className="size-4 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-background bg-card shadow-lg">
            <Image
              image={hero.image}
              sizes="(min-width: 1024px) 50vw, 100vw"
              preload
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          {hero.lottieSrc ? (
            <div className="absolute -top-4 -right-2 z-10 sm:-top-6 sm:-right-4">
              <HeavyEffect
                effect="lottie"
                props={{
                  src: hero.lottieSrc,
                  label: hero.lottieLabel,
                  className: "absolute inset-0 size-20 sm:size-24",
                }}
                poster={posterSun}
                className="size-20 sm:size-24"
              />
            </div>
          ) : null}

          {hero.badgeText ? (
            <div className="absolute -bottom-4 left-4 z-10 rounded-2xl border-2 border-background bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-md sm:left-6">
              {hero.badgeText}
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
