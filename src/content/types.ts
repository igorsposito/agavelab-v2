/**
 * Conteúdo das páginas em pt-BR.
 * Nos textos, `[rótulo](/url)` vira link interno e `**texto**` vira negrito.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "cards"; items: { title: string; text: string }[] }
  | { type: "h3"; text: string };

export type Section = { title: string; blocks: Block[] };

export type Faq = { q: string; a: string };

export type Crumb = { name: string; path: string };

export type Keywords = { primary: string; secondary: string[] };

export type Page = {
  /** Caminho público, ex.: "/criacao-de-landing-pages". */
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Migalhas entre "Início" e a página atual. */
  parents?: Crumb[];
  breadcrumbName: string;
  sections: Section[];
  faq: Faq[];
  whatsappMessage: string;
  related: { label: string; href: string }[];
  keywords: Keywords;
  /** Gera schema Service com este nome. */
  serviceName?: string;
  /** Área atendida para o schema Service (padrão: Brasil). */
  areaServed?: { type: "City" | "State" | "Country"; name: string }[];
};
