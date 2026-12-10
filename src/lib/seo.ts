import type { Metadata } from "next";

import type { Crumb, Faq } from "@/content/types";
import { absoluteUrl, site } from "@/lib/site";

const ogImage = {
  url: site.ogImage,
  width: 1200,
  height: 676,
  alt: "Ágave Lab — criação de sites, landing pages e sistemas web",
  type: "image/jpeg",
};

/** Metadados únicos por página (páginas somente em pt-BR). */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  return {
    // `absolute` evita o sufixo "| Ágave Lab" duplicado: os títulos já trazem a marca.
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "pt_BR",
      url: absoluteUrl(path),
      siteName: site.name,
      title,
      description,
      images: [ogImage],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.ogImage],
    },
  };
}

export const orgId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

/** Grafo principal: empresa (Organization + ProfessionalService) e WebSite. */
export function organizationGraph() {
  const business = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    name: site.name,
    alternateName: site.alternateName,
    url: site.url,
    logo: absoluteUrl(site.logo),
    image: absoluteUrl(site.ogImage),
    description:
      "Estúdio de desenvolvimento web em Vitória da Conquista-BA. Criação de sites institucionais, landing pages, lojas virtuais e sistemas web em Next.js e React, com atendimento em todo o Brasil e no exterior.",
    email: site.email,
    telephone: site.phoneE164,
    taxID: site.cnpj,
    priceRange: `A partir de R$ ${site.priceFrom}`,
    currenciesAccepted: "BRL",
    // Empresa de área de atendimento: sem endereço de rua público.
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: site.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Vitória da Conquista" },
      { "@type": "State", name: "Bahia" },
      { "@type": "Country", name: "Brasil" },
      "Mundo",
    ],
    knowsLanguage: ["pt-BR", "en", "es", "fr", "de"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneE164,
      email: site.email,
      contactType: "sales",
      areaServed: ["BR", "Worldwide"],
      availableLanguage: ["Portuguese", "English", "Spanish"],
    },
    hasMap: site.googleMapsUrl,
    sameAs: site.sameAs,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        inLanguage: "pt-BR",
        publisher: { "@id": orgId },
      },
    ],
  };
}

/**
 * Avaliações reais exibidas na home, ligadas à empresa pelo mesmo @id.
 * Obs.: o Google não exibe estrelas para avaliações "da própria empresa",
 * mas os dados continuam válidos e coerentes com o Perfil da Empresa.
 */
export function reviewsLd(
  reviews: readonly { name: string; rating: number; text: string; isoDate: string }[]
) {
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avg.toFixed(1),
      reviewCount: reviews.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      datePublished: r.isoDate,
      reviewBody: r.text,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    })),
  };
}

export function breadcrumbLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Remove a marcação [rótulo](/url) e **negrito** para texto puro (schema). */
export const plainText = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

export function faqLd(faq: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.a) },
    })),
  };
}

export function serviceLd({
  name,
  description,
  path,
  areaServed = [{ type: "Country", name: "Brasil" }],
}: {
  name: string;
  description: string;
  path: string;
  areaServed?: { type: string; name: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": orgId },
    areaServed: areaServed.map((a) => ({ "@type": a.type, name: a.name })),
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: site.priceFrom,
        priceCurrency: "BRL",
      },
      description: "Valor sob orçamento, conforme o escopo do projeto.",
    },
  };
}

export function articleLd(post: {
  title: string;
  description: string;
  path: string;
  published: string;
  modified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(post.path),
    mainEntityOfPage: absoluteUrl(post.path),
    datePublished: post.published,
    dateModified: post.modified ?? post.published,
    inLanguage: "pt-BR",
    image: absoluteUrl(site.ogImage),
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": orgId },
  };
}
