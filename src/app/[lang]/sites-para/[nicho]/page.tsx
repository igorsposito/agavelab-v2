import type { Metadata } from "next";
import { notFound } from "next/navigation";

import StandardPage, { metadataFor } from "@/components/content/StandardPage";
import { nichePages } from "@/content/local";

const findPage = (lang: string, nicho: string) =>
  lang === "pt" ? nichePages.find((page) => page.slug === nicho) : undefined;

// Cache Components exige ao menos um resultado por idioma: nos demais idiomas
// as páginas viram 404 (conteúdo só em pt-BR).
export function generateStaticParams() {
  return nichePages.map((page) => ({ nicho: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/sites-para/[nicho]">): Promise<Metadata> {
  const { lang, nicho } = await params;
  const page = findPage(lang, nicho);
  return page ? metadataFor(page) : {};
}

export default async function Page({ params }: PageProps<"/[lang]/sites-para/[nicho]">) {
  const { lang, nicho } = await params;
  const page = findPage(lang, nicho);
  if (!page) notFound();
  return <StandardPage page={page} />;
}
