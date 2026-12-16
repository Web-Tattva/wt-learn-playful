import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PortalDashboard } from "@/components/features/portal-dashboard";
import { Badge, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getNotices, getPortalProfiles, getPrograms, getSite, getTimetable } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/portal";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.portal;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function PortalPage() {
  const [site, profiles, timetable, notices, programs] = await Promise.all([
    getSite(),
    getPortalProfiles(),
    getTimetable(),
    getNotices(),
    getPrograms(),
  ]);
  const { portal } = site.pages;
  const { ui } = site;
  const programNames = Object.fromEntries(programs.map((p) => [p.slug, p.title]));
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: portal.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...portal.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <Section>
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-primary/20 bg-secondary/60 px-4 py-3 text-sm font-medium text-foreground">
          <Badge variant="secondary" className="rounded-full px-3 py-0.5 text-xs font-bold">
            {ui.sampleBadge}
          </Badge>
          <span>{portal.demoBanner}</span>
        </div>
        <PortalDashboard
          profiles={profiles}
          timetable={timetable}
          notices={notices}
          programNames={programNames}
          labels={ui.portal}
          sampleLabel={ui.sampleBadge}
        />
      </Section>
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
