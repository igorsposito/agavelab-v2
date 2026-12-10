import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ContentPage from "@/components/content/ContentPage";
import { homeCrumb } from "@/components/content/StandardPage";
import type { Section } from "@/content/types";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/sobre";
const title = "Sobre a Ágave Lab | Estúdio Web em Vitória da Conquista";
const description =
  "Conheça a Ágave Lab, estúdio de desenvolvimento web de Vitória da Conquista-BA que cria sites, landing pages e sistemas em Next.js para todo o Brasil.";

export const metadata: Metadata = pageMetadata({ title, description, path });

const sections: Section[] = [
  {
    title: "Quem somos",
    blocks: [
      {
        type: "p",
        text: "A Ágave Lab é um estúdio de desenvolvimento web de **Vitória da Conquista, na Bahia**. Criamos sites institucionais, landing pages, lojas virtuais e sistemas web sob medida para empresas e profissionais que querem uma presença digital rápida, bonita e que gere resultado.",
      },
      {
        type: "p",
        text: "Trabalhamos com tecnologia moderna, principalmente [Next.js e React](/desenvolvimento-nextjs-react), e cuidamos de cada projeto do design à publicação, com atenção à velocidade, ao SEO e à experiência no celular.",
      },
    ],
  },
  {
    title: "Como atendemos",
    blocks: [
      {
        type: "list",
        items: [
          "Atendimento online para todo o Brasil e o exterior, por WhatsApp e videochamada.",
          "Visita presencial sob agendamento para clientes de [Vitória da Conquista](/criacao-de-sites-vitoria-da-conquista).",
          "Site disponível em português, inglês, espanhol, francês e alemão.",
          "Projetos a partir de **R$ 899**, sempre sob orçamento.",
        ],
      },
    ],
  },
  {
    title: "Dados da empresa",
    blocks: [
      {
        type: "list",
        items: [
          `**Nome:** ${site.name}`,
          `**CNPJ:** ${site.cnpj}`,
          `**Cidade:** ${site.city} - ${site.state}`,
          `**E-mail:** ${site.email}`,
          `**WhatsApp:** ${site.phone}`,
        ],
      },
      {
        type: "p",
        text: "Veja alguns trabalhos no nosso [portfólio](/portfolio) e confira os [serviços](/criacao-de-sites-institucionais) que oferecemos.",
      },
    ],
  },
];

export default async function Page({ params }: PageProps<"/[lang]/sobre">) {
  const { lang } = await params;
  if (lang !== "pt") notFound();

  return (
    <ContentPage
      crumbs={[homeCrumb, { name: "Sobre", path }]}
      h1="Sobre a Ágave Lab"
      intro="Somos um estúdio de desenvolvimento web baiano que transforma ideias em sites e sistemas rápidos, modernos e feitos para crescer."
      sections={sections}
      related={[
        { label: "Portfólio", href: "/portfolio" },
        { label: "Blog", href: "/blog" },
        { label: "Criação de sites na Bahia", href: "/criacao-de-sites-bahia" },
      ]}
      whatsappMessage="Olá! Vim pelo site da Ágave Lab e quero conversar sobre um projeto."
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: title,
          url: `${site.url}${path}`,
          inLanguage: "pt-BR",
        },
      ]}
    />
  );
}
