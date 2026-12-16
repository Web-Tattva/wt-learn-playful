import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { TrialForm } from "@/components/features/trial-form";
import { Section, SectionHeading } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getLegalPages, getPrograms, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/trial";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.trial;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function TrialPage() {
  const [site, programs, legalPages, shared] = await Promise.all([
    getSite(),
    getPrograms(),
    getLegalPages(),
    sharedSections(),
  ]);
  const privacy = legalPages.find((p) => p.key === "privacy");
  const { trial } = site.pages;
  const { ui } = site;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: trial.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...trial.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <Section aria-labelledby="trial-form-heading">
        <div className="mx-auto max-w-2xl">
          <SectionHeading id="trial-form-heading" {...trial.form} />
          <TrialForm
            programs={programs}
            copy={ui.trial}
            formCopy={ui.form}
            privacy={{ label: ui.cookie.policyLink, href: privacy ? `/legal/${privacy.slug}` : null }}
            endpoint={site.forms.endpoint}
          />
        </div>
      </Section>
      <SectionList order={trial.sections} sections={shared} />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
