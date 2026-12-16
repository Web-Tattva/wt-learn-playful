import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/timetable";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.timetable;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function TimetablePage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const { timetable } = site.pages;
  const crumbs = [
    { name: site.ui.home, path: "/" },
    { name: timetable.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...timetable.header} breadcrumbs={crumbs} breadcrumbLabel={site.ui.breadcrumb} />
      <SectionList order={timetable.sections} sections={shared} />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
