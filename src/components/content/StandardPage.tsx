import type { Metadata } from "next";

import ContentPage from "@/components/content/ContentPage";
import type { Crumb, Page } from "@/content/types";
import { pageMetadata, serviceLd } from "@/lib/seo";

export const homeCrumb: Crumb = { name: "Início", path: "/pt" };

export const crumbsFor = (page: Pick<Page, "parents" | "breadcrumbName" | "path">): Crumb[] => [
  homeCrumb,
  ...(page.parents ?? []),
  { name: page.breadcrumbName, path: page.path },
];

export const metadataFor = (page: Page): Metadata =>
  pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: page.path });

/** Renderiza uma página de serviço, SEO local ou segmento a partir do conteúdo. */
export default function StandardPage({ page }: { page: Page }) {
  const jsonLd = page.serviceName
    ? [
        serviceLd({
          name: page.serviceName,
          description: page.metaDescription,
          path: page.path,
          areaServed: page.areaServed,
        }),
      ]
    : [];

  return (
    <ContentPage
      crumbs={crumbsFor(page)}
      h1={page.h1}
      intro={page.intro}
      sections={page.sections}
      faq={page.faq}
      related={page.related}
      whatsappMessage={page.whatsappMessage}
      jsonLd={jsonLd}
    />
  );
}
