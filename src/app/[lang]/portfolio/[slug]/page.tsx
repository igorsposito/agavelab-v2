import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import ContentPage from "@/components/content/ContentPage";
import { homeCrumb } from "@/components/content/StandardPage";
import { projects } from "@/content/portfolio";
import { orgId, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const findProject = (lang: string, slug: string) =>
  lang === "pt" ? projects.find((project) => project.slug === slug) : undefined;

// Cache Components exige ao menos um resultado por idioma: nos demais idiomas
// as páginas viram 404 (conteúdo só em pt-BR).
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/portfolio/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = findProject(lang, slug);
  if (!project) return {};
  return pageMetadata({
    title: `Site ${project.name} | Portfólio Ágave Lab`,
    description: `${project.summary} Feito pela Ágave Lab.`,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function Page({ params }: PageProps<"/[lang]/portfolio/[slug]">) {
  const { lang, slug } = await params;
  const project = findProject(lang, slug);
  if (!project) notFound();

  const path = `/portfolio/${project.slug}`;

  return (
    <ContentPage
      crumbs={[homeCrumb, { name: "Portfólio", path: "/portfolio" }, { name: project.name, path }]}
      h1={`Site ${project.name}`}
      intro={project.summary}
      meta={<p>{project.segment}</p>}
      sections={[
        {
          title: "Sobre o projeto",
          blocks: [
            ...project.description.map((text) => ({ type: "p" as const, text })),
            { type: "p" as const, text: `Veja o site no ar: [${project.url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}](${project.url})` },
          ],
        },
        {
          title: "Destaques",
          blocks: [
            { type: "list" as const, items: project.highlights },
            { type: "p" as const, text: `Tecnologias: **${project.stack.join(", ")}**.` },
          ],
        },
      ]}
      related={[
        project.related,
        ...projects
          .filter((other) => other.slug !== project.slug)
          .map((other) => ({ label: other.name, href: `/portfolio/${other.slug}` })),
      ]}
      whatsappMessage="Olá! Vi o portfólio da Ágave Lab e quero um site para o meu negócio."
      ctaLabel="Quero um site assim"
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          image: absoluteUrl(project.image),
          name: `Site ${project.name}`,
          url: absoluteUrl(path),
          about: project.segment,
          description: project.summary,
          creator: { "@id": orgId },
          sameAs: project.url,
          inLanguage: "pt-BR",
        },
      ]}
    >
      {/* Prévia do site em uma moldura de navegador */}
      <section className="bg-[#07111f] py-16 text-white sm:py-20">
        <div className="mx-auto w-full max-w-[1100px] px-6 sm:px-10 lg:px-8">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="agave-reveal agave-card group block overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0d1726] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </span>
              <span className="flex-1 truncate rounded-full bg-white/[0.05] px-4 py-1.5 text-center text-[12px] text-slate-400">
                {project.url.replace(/^https?:\/\/|\/$/g, "")}
              </span>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="text-[#00e5f0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={`Página inicial do site ${project.name}, desenvolvido pela Ágave Lab`}
                fill
                sizes="(min-width: 1100px) 1036px, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </a>
        </div>
      </section>
    </ContentPage>
  );
}
