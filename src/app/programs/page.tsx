import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.programs;
  return pageMetadata(site, { path: "/programs", title: seo.title, description: seo.description });
}

export default async function ProgramsPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections({ allPrograms: true })]);
  const { programs } = site.pages;
  const crumbs = [
    { name: site.ui.home, path: "/" },
    { name: programs.header.title, path: "/programs" },
  ];

  return (
    <>
      <PageHeader
        title={programs.header.title}
        subtitle={programs.header.subtitle}
        breadcrumbs={crumbs}
        breadcrumbLabel={site.ui.breadcrumb}
      />
      <SectionList order={programs.sections} sections={shared} />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
