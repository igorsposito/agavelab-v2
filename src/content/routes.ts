/**
 * Páginas exclusivas em pt-BR, servidas na raiz do domínio
 * (ex.: /criacao-de-landing-pages) e renderizadas internamente em /pt/...
 * Usado pelo next.config (rewrites/redirects) — mantenha sem imports.
 */
export const serviceSlugs = [
  "criacao-de-sites-institucionais",
  "criacao-de-landing-pages",
  "desenvolvimento-de-sistemas-web",
  "criacao-de-loja-virtual",
  "sites-multilingues",
  "redesign-de-sites",
  "ui-ux-design",
  "otimizacao-de-velocidade-de-sites",
  "desenvolvimento-nextjs-react",
] as const;

export const localSlugs = [
  "criacao-de-sites-vitoria-da-conquista",
  "criacao-de-sites-bahia",
] as const;

/** Primeiro segmento de todas as URLs exclusivas em pt-BR. */
export const ptRootSegments = [
  ...serviceSlugs,
  ...localSlugs,
  "criacao-de-sites",
  "sites-para",
  "blog",
  "sobre",
  "portfolio",
] as const;
