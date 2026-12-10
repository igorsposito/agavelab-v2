import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CardGrid from "@/components/content/CardGrid";
import ContentPage from "@/components/content/ContentPage";
import { homeCrumb } from "@/components/content/StandardPage";
import { formatPostDate, postPath, posts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";

const path = "/blog";
const title = "Blog: Sites, SEO e Marketing Digital | Ágave Lab";
const description =
  "Artigos práticos sobre criação de sites, landing pages, SEO, velocidade e tecnologia para empresas que querem crescer na internet.";

export const metadata: Metadata = pageMetadata({ title, description, path });

export default async function Page({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (lang !== "pt") notFound();

  const items = [...posts]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((post) => ({
      href: postPath(post.slug),
      title: post.title,
      text: post.description,
      meta: `${formatPostDate(post.published)} · ${post.readingMinutes} min de leitura`,
    }));

  return (
    <ContentPage
      crumbs={[homeCrumb, { name: "Blog", path }]}
      h1="Blog da Ágave Lab"
      intro="Guias e comparativos para você tomar boas decisões sobre o site da sua empresa: preços, formatos, tecnologia, SEO e velocidade."
      whatsappMessage="Olá! Vim pelo blog da Ágave Lab e quero conversar sobre o meu site."
    >
      <CardGrid items={items} />
    </ContentPage>
  );
}
