import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StandardPage, { metadataFor } from "@/components/content/StandardPage";
import { localPages } from "@/content/local";
import { servicePages } from "@/content/services";

const pages = [...servicePages, ...localPages];
const findPage = (lang: string, slug: string) =>
  lang === "pt" ? pages.find((page) => page.path === `/${slug}`) : undefined;

/** Serviços e SEO local: somente em pt-BR, servidos na raiz (/criacao-de-landing-pages). */
// Cache Components exige ao menos um resultado por idioma: nos demais idiomas
// as páginas viram 404 (conteúdo só em pt-BR).
export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.path.slice(1) }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = findPage(lang, slug);
  return page ? metadataFor(page) : {};
}

export default async function Page({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const page = findPage(lang, slug);
  if (!page) notFound();
  return <StandardPage page={page} />;
}
