import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CardGrid from "@/components/content/CardGrid";
import ContentPage from "@/components/content/ContentPage";
import { homeCrumb } from "@/components/content/StandardPage";
import { projects } from "@/content/portfolio";
import { pageMetadata } from "@/lib/seo";

const path = "/portfolio";
const title = "Portfólio de Sites Desenvolvidos | Ágave Lab";
const description =
  "Conheça sites desenvolvidos pela Ágave Lab em Next.js para profissionais da saúde e do direito. Projetos reais, rápidos e otimizados para o Google.";

export const metadata: Metadata = pageMetadata({ title, description, path });

export default async function Page({ params }: PageProps<"/[lang]/portfolio">) {
  const { lang } = await params;
  if (lang !== "pt") notFound();

  const items = projects.map((project) => ({
    href: `/portfolio/${project.slug}`,
    title: project.name,
    meta: project.segment,
    text: project.summary,
    image: { src: project.image, alt: `Página inicial do site ${project.name}` },
  }));

  return (
    <ContentPage
      crumbs={[homeCrumb, { name: "Portfólio", path }]}
      h1="Portfólio de sites"
      intro="Alguns dos projetos que já estão no ar. Cada site é criado do zero para a marca e o público do cliente, com Next.js, foco em velocidade e SEO."
      whatsappMessage="Olá! Vi o portfólio da Ágave Lab e quero um site para o meu negócio."
    >
      <CardGrid items={items} />
    </ContentPage>
  );
}
