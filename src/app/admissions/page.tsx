import type { Metadata } from "next";

import { AdmissionsForm } from "@/components/features/admissions-form";
import { JsonLd } from "@/components/features/json-ld";
import { Section, SectionHeading } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getBatches, getLegalPages, getPrograms, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/admissions";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.admissions;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function AdmissionsPage() {
  const [site, programs, batches, legalPages, shared] = await Promise.all([
    getSite(),
    getPrograms(),
    getBatches(),
    getLegalPages(),
    sharedSections(),
  ]);
  const privacy = legalPages.find((p) => p.key === "privacy");
  const { admissions } = site.pages;
  const { ui } = site;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: admissions.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...admissions.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <Section aria-labelledby="admissions-form-heading">
        <div className="mx-auto max-w-3xl">
          <SectionHeading id="admissions-form-heading" {...admissions.form} />
          <AdmissionsForm
            programs={programs}
            batches={batches}
            copy={ui.admissions}
            formCopy={ui.form}
            privacy={{ label: ui.cookie.policyLink, href: privacy ? `/legal/${privacy.slug}` : null }}
            endpoint={site.forms.endpoint}
          />
        </div>
      </Section>
      <SectionList order={admissions.sections} sections={shared} />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
