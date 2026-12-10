import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CardGrid from "@/components/content/CardGrid";
import ContentPage from "@/components/content/ContentPage";
import { homeCrumb } from "@/components/content/StandardPage";
import { nichePages } from "@/content/local";
import { pageMetadata } from "@/lib/seo";

const path = "/sites-para";
const title = "Sites por Segmento: Clínicas, Advogados e Mais | Ágave Lab";
const description =
  "Sites pensados para cada segmento: clínicas, advogados, imobiliárias, restaurantes, construtoras e contadores. Conheça as soluções da Ágave Lab.";

export const metadata: Metadata = pageMetadata({ title, description, path });

export default async function Page({ params }: PageProps<"/[lang]/sites-para">) {
  const { lang } = await params;
  if (lang !== "pt") notFound();

  const items = nichePages.map((page) => ({
    href: page.path,
    title: page.cardTitle,
    text: page.intro,
  }));

  return (
    <ContentPage
      crumbs={[homeCrumb, { name: "Sites por segmento", path }]}
      h1="Sites para cada segmento"
      intro="Cada tipo de negócio tem clientes, regras e jornadas diferentes. Conheça como adaptamos o site às necessidades do seu segmento."
      whatsappMessage="Olá! Vim pelo site da Ágave Lab e quero um orçamento de site para o meu segmento."
    >
      <CardGrid items={items} />
    </ContentPage>
  );
}
