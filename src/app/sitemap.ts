import type { MetadataRoute } from "next";

import { posts, postPath } from "@/content/blog";
import { cityPages, localPages, nichePages } from "@/content/local";
import { projects } from "@/content/portfolio";
import { servicePages } from "@/content/services";
import { htmlLang, locales } from "@/i18n/config";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Home em todos os idiomas, ligadas por hreflang.
  const languages = {
    ...Object.fromEntries(locales.map((locale) => [htmlLang[locale], absoluteUrl(`/${locale}`)])),
    "x-default": absoluteUrl("/"),
  };

  const homes: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: absoluteUrl(`/${locale}`),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));

  // Páginas exclusivas em pt-BR.
  const page = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority,
    ...(lastModified ? { lastModified } : {}),
  });

  return [
    ...homes,
    ...servicePages.map((p) => page(p.path, 0.9)),
    ...localPages.map((p) => page(p.path, 0.9)),
    page("/criacao-de-sites", 0.6),
    ...cityPages.map((p) => page(p.path, 0.7)),
    page("/sites-para", 0.6),
    ...nichePages.map((p) => page(p.path, 0.7)),
    page("/portfolio", 0.7),
    ...projects.map((p) => page(`/portfolio/${p.slug}`, 0.6)),
    page("/blog", 0.7),
    ...posts.map((p) => page(postPath(p.slug), 0.6, p.modified ?? p.published)),
    page("/sobre", 0.5),
  ];
}
