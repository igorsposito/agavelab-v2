import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StandardPage, { metadataFor } from "@/components/content/StandardPage";
import { cityPages } from "@/content/local";

const findPage = (lang: string, cidade: string) =>
  lang === "pt" ? cityPages.find((page) => page.slug === cidade) : undefined;

// Cache Components exige ao menos um resultado por idioma: nos demais idiomas
// as páginas viram 404 (conteúdo só em pt-BR).
export function generateStaticParams() {
  return cityPages.map((page) => ({ cidade: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/criacao-de-sites/[cidade]">): Promise<Metadata> {
  const { lang, cidade } = await params;
  const page = findPage(lang, cidade);
  return page ? metadataFor(page) : {};
}

export default async function Page({ params }: PageProps<"/[lang]/criacao-de-sites/[cidade]">) {
  const { lang, cidade } = await params;
  const page = findPage(lang, cidade);
  if (!page) notFound();
  return <StandardPage page={page} />;
}
