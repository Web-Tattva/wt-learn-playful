import type { Metadata } from "next";

import { PlayfulHero } from "@/components/sections/playful-hero";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.home;
  return pageMetadata(site, { path: "/", title: seo.title, description: seo.description });
}

export default async function HomePage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections({ homeMode: true })]);
  const { home } = site.pages;

  return (
    <>
      <PlayfulHero hero={home.hero} externalLabel={site.ui.externalLinkSuffix} />
      <SectionList order={home.sections} sections={shared} />
    </>
  );
}
