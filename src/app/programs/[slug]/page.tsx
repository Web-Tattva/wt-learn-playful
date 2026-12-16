import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BatchCard } from "@/components/features/batch-card";
import { JsonLd } from "@/components/features/json-ld";
import { Badge, Button, Card, CardContent, Icon, Image, Section, SmartLink } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getBatches, getProgram, getPrograms, getSite } from "@/lib/data";
import { EMPTY_STATIC_PARAM, slugParams } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const programs = await getPrograms();
  return slugParams(programs.map((p) => p.slug));
}

export async function generateMetadata({
  params,
}: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, program] = await Promise.all([getSite(), getProgram(slug)]);
  if (!program) return {};
  return pageMetadata(site, {
    path: `/programs/${program.slug}`,
    title: program.seo?.title ?? program.title,
    description: program.seo?.description ?? program.summary,
  });
}

export default async function ProgramDetailPage({ params }: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) notFound();

  const [site, program, allBatches] = await Promise.all([
    getSite(),
    getProgram(slug),
    getBatches(),
  ]);
  if (!program) notFound();

  const shared = await sharedSections({ program });
  const programBatches = allBatches.filter((b) => b.program === program.slug);
  const { detail } = site.pages.programs;
  const { ui } = site;

  const crumbs = [
    { name: ui.home, path: "/" },
    { name: site.pages.programs.header.title, path: "/programs" },
    { name: program.title, path: `/programs/${program.slug}` },
  ];

  return (
    <>
      <PageHeader
        title={program.title}
        subtitle={program.summary}
        breadcrumbs={crumbs}
        breadcrumbLabel={ui.breadcrumb}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            {program.image ? (
              <div className="overflow-hidden rounded-3xl border-2 bg-surface shadow-sm">
                <Image
                  image={program.image}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  preload
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            ) : null}

            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              {program.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Syllabus / Curriculum Modules */}
            {program.syllabus.length > 0 ? (
              <div className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-foreground">
                  {detail.syllabusTitle}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {program.syllabus.map((mod, idx) => (
                    <Card key={mod.module} className="rounded-2xl border-2 bg-card shadow-xs">
                      <CardContent className="space-y-3 p-5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-sm font-bold text-primary">
                            {idx + 1}
                          </span>
                          <h3 className="font-heading text-base font-bold text-foreground">
                            {mod.module}
                          </h3>
                        </div>
                        <ul className="space-y-1.5 text-sm text-muted-foreground">
                          {mod.topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-2">
                              <Icon name="check" className="mt-0.5 size-4 shrink-0 text-success" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <Card className="rounded-3xl border-2 border-primary/25 bg-surface shadow-md">
              <CardContent className="space-y-5 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-bold">
                    {program.category}
                  </Badge>
                  <span className="font-heading text-2xl font-bold text-primary">{program.fee}</span>
                </div>

                {program.registrationFee ? (
                  <p className="text-xs font-semibold text-muted-foreground">
                    {ui.programs.feeLabel}: {program.registrationFee}
                  </p>
                ) : null}

                <dl className="divide-y rounded-2xl border bg-background px-4 text-sm">
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-muted-foreground">{ui.programs.ageLabel}</dt>
                    <dd className="font-bold text-foreground">{program.ageGroup}</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-muted-foreground">{ui.programs.durationLabel}</dt>
                    <dd className="font-bold text-foreground">{program.duration}</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-muted-foreground">{ui.programs.ratioLabel}</dt>
                    <dd className="font-bold text-foreground">{program.ratio}</dd>
                  </div>
                </dl>

                {program.features.length > 0 ? (
                  <div className="space-y-2.5">
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {detail.featuresTitle}
                    </h3>
                    <ul className="space-y-2 text-sm text-foreground">
                      {program.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Icon name="circle-check" className="mt-0.5 size-4 shrink-0 text-success" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="flex flex-col gap-2.5 pt-2">
                  <Button asChild size="lg" className="h-12 w-full rounded-full font-bold">
                    <SmartLink
                      href={`/admissions?program=${encodeURIComponent(program.slug)}`}
                      externalLabel={ui.externalLinkSuffix}
                    >
                      {ui.programs.applyNow}
                      <Icon name="arrow-right" className="size-4" />
                    </SmartLink>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="h-12 w-full rounded-full border-2 bg-background font-bold">
                    <SmartLink
                      href={`/trial?program=${encodeURIComponent(program.slug)}`}
                      externalLabel={ui.externalLinkSuffix}
                    >
                      {ui.programs.bookTrial}
                    </SmartLink>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-2 bg-card p-6 shadow-xs">
              <h3 className="font-heading text-lg font-bold text-foreground">{detail.ctaTitle}</h3>
              {detail.ctaSubtitle ? (
                <p className="mt-1 text-sm text-muted-foreground">{detail.ctaSubtitle}</p>
              ) : null}
              <Button asChild variant="link" className="mt-2 h-auto p-0 font-bold text-primary">
                <SmartLink href="/programs" externalLabel={ui.externalLinkSuffix}>
                  ← {ui.backToPrograms}
                </SmartLink>
              </Button>
            </Card>
          </aside>
        </div>
      </Section>

      {programBatches.length > 0 ? (
        <Section tone="surface" aria-labelledby="program-batches-heading">
          <h2 id="program-batches-heading" className="mb-6 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            {detail.batchesTitle}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programBatches.map((batch) => (
              <BatchCard
                key={batch.id}
                batch={batch}
                labels={{ ...ui.batches, externalLabel: ui.externalLinkSuffix }}
              />
            ))}
          </div>
        </Section>
      ) : null}

      <SectionList order={["reviews", "faq", "cta"]} sections={shared} />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
