import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CardGrid from "@/components/content/CardGrid";
import ContentPage from "@/components/content/ContentPage";
import { homeCrumb } from "@/components/content/StandardPage";
import { cityPages, localPages } from "@/content/local";
import { pageMetadata } from "@/lib/seo";

const path = "/criacao-de-sites";
const title = "Criação de Sites por Cidade | Bahia e Brasil | Ágave Lab";
const description =
  "Criação de sites para empresas de Vitória da Conquista, Salvador, Feira de Santana, Itabuna, Ilhéus, Jequié e de todo o Brasil, com atendimento online.";

export const metadata: Metadata = pageMetadata({ title, description, path });

export default async function Page({ params }: PageProps<"/[lang]/criacao-de-sites">) {
  const { lang } = await params;
  if (lang !== "pt") notFound();

  const items = [...localPages, ...cityPages].map((page) => ({
    href: page.path,
    title: page.h1,
    text: page.metaDescription,
  }));

  return (
    <ContentPage
      crumbs={[homeCrumb, { name: "Criação de sites", path }]}
      h1="Criação de sites por cidade"
      intro="Somos de Vitória da Conquista-BA e atendemos empresas de toda a Bahia, do Brasil e do exterior. Veja como trabalhamos em algumas das cidades atendidas."
      whatsappMessage="Olá! Vim pelo site da Ágave Lab e quero um orçamento de site."
    >
      <CardGrid items={items} />
    </ContentPage>
  );
}
