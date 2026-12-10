import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ContentPage from "@/components/content/ContentPage";
import { homeCrumb } from "@/components/content/StandardPage";
import { formatPostDate, postPath, posts } from "@/content/blog";
import { articleLd, pageMetadata } from "@/lib/seo";

const findPost = (lang: string, slug: string) =>
  lang === "pt" ? posts.find((post) => post.slug === slug) : undefined;

// Cache Components exige ao menos um resultado por idioma: nos demais idiomas
// as páginas viram 404 (conteúdo só em pt-BR).
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = findPost(lang, slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle,
    description: post.description,
    path: postPath(post.slug),
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.modified ?? post.published,
  });
}

export default async function Page({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  const post = findPost(lang, slug);
  if (!post) notFound();

  const path = postPath(post.slug);

  return (
    <ContentPage
      crumbs={[homeCrumb, { name: "Blog", path: "/blog" }, { name: post.title, path }]}
      h1={post.title}
      intro={post.intro}
      meta={
        <p>
          Por Ágave Lab · <time dateTime={post.published}>{formatPostDate(post.published)}</time> ·{" "}
          {post.readingMinutes} min de leitura
        </p>
      }
      sections={post.sections}
      faq={post.faq}
      related={post.related}
      whatsappMessage={post.whatsappMessage}
      ctaLabel="Falar com a Ágave Lab"
      jsonLd={[
        articleLd({
          title: post.title,
          description: post.description,
          path,
          published: post.published,
          modified: post.modified,
        }),
      ]}
    />
  );
}
