import type { NextConfig } from "next";

import {
  defaultLocale,
  frenchCountriesList,
  germanCountriesList,
  LOCALE_COOKIE,
  locales,
  portugueseCountriesList,
  spanishCountriesList,
} from "./src/i18n/config";
import { ptRootSegments } from "./src/content/routes";
import { posts } from "./src/content/blog";
import { cityPages, localPages, nichePages } from "./src/content/local";
import { projects } from "./src/content/portfolio";
import { servicePages } from "./src/content/services";

/**
 * Robôs (Google, Bing, redes sociais, ferramentas de teste) nunca são
 * redirecionados pelo país: em "/" recebem a versão x-default (português),
 * cujo canonical aponta para /pt. Todas as versões continuam acessíveis
 * pelas próprias URLs e pelo hreflang/sitemap.
 */
const BOT_USER_AGENT =
  ".*(?:[Bb]ot|[Cc]rawl|[Ss]pider|[Ss]lurp|facebookexternalhit|WhatsApp|Lighthouse|PageSpeed|GTmetrix|Google-InspectionTool|Google-Extended|Mediapartners).*";

const isBot = [{ type: "header" as const, key: "user-agent", value: BOT_USER_AGENT }];

/** Primeiro segmento das páginas exclusivas em pt-BR (regex). */
const PT_ROOT = ptRootSegments.join("|");

/**
 * Lista exata das URLs em pt-BR que existem (sem a barra inicial).
 * Com Cache Components, um slug inexistente renderizado sob demanda
 * responderia 200 + noindex ("soft 404"); por isso só as URLs válidas são
 * reescritas para /pt e o resto vai para uma rota que responde 404 de verdade.
 */
const PT_PATHS = [
  ...[...servicePages, ...localPages, ...cityPages, ...nichePages].map((page) => page.path),
  "/criacao-de-sites",
  "/sites-para",
  "/blog",
  ...posts.map((post) => `/blog/${post.slug}`),
  "/portfolio",
  ...projects.map((project) => `/portfolio/${project.slug}`),
  "/sobre",
].map((path) => path.slice(1));

/** Destino das URLs inexistentes: não é um idioma, então o layout responde 404. */
const NOT_FOUND = "/404";
const OTHER_LOCALES = locales.filter((locale) => locale !== defaultLocale).join("|");
const PT_VALID = PT_PATHS.join("|");

/**
 * Detecção de idioma na raiz "/".
 *
 * Feita com redirects nativos (e não com proxy/middleware) porque a Vercel os
 * executa na borda da rede, sem função serverless: sem cold start e sem rodar
 * código em todas as requisições. A primeira regra que casar vence:
 * 1. Idioma escolhido manualmente na bolinha (cookie)
 * 2. País de acesso (geolocalização por IP da Vercel)
 * 3. Idioma do navegador (Accept-Language)
 * 4. Português
 */
function localeRedirects() {
  const to = (locale: string) => ({
    source: "/",
    destination: `/${locale}`,
    permanent: false,
    missing: isBot,
  });

  const byCookie = locales.map((locale) => ({
    ...to(locale),
    has: [{ type: "cookie" as const, key: LOCALE_COOKIE, value: locale }],
  }));

  const countryGroups: [string, readonly string[]][] = [
    ["pt", portugueseCountriesList],
    ["es", spanishCountriesList],
    ["fr", frenchCountriesList],
    ["de", germanCountriesList],
  ];

  const byCountry = [
    ...countryGroups.map(([locale, countries]) => ({
      ...to(locale),
      has: [
        {
          type: "header" as const,
          key: "x-vercel-ip-country",
          value: `(${countries.join("|")})`,
        },
      ],
    })),
    // País identificado, mas fora das listas: inglês.
    {
      ...to("en"),
      has: [{ type: "header" as const, key: "x-vercel-ip-country" }],
    },
  ];

  const byBrowser = locales.map((locale) => ({
    ...to(locale),
    has: [
      {
        type: "header" as const,
        key: "accept-language",
        value: `\\s*${locale}.*`,
      },
    ],
  }));

  return [...byCookie, ...byCountry, ...byBrowser, to(defaultLocale)];
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // 404 própria para endereços fora das rotas (ex.: idioma inválido).
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      ...localeRedirects(),
      // Páginas em pt-BR têm uma única URL (na raiz): /pt/blog -> /blog
      {
        source: `/pt/:root(${PT_ROOT})`,
        destination: "/:root",
        permanent: true,
      },
      {
        source: `/pt/:root(${PT_ROOT})/:rest+`,
        destination: "/:root/:rest+",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Robôs em "/" veem a versão x-default (pt) sem redirecionamento.
        {
          source: "/",
          destination: `/${defaultLocale}`,
          has: isBot,
        },
        // URLs em pt-BR na raiz renderizadas pela árvore /pt.
        ...PT_PATHS.map((path) => ({ source: `/${path}`, destination: `/pt/${path}` })),
        // Qualquer outra URL nessas pastas, ou abaixo de um idioma, não existe:
        // 404 real em vez de "soft 404". (As páginas válidas em /pt/... já
        // foram redirecionadas para a raiz pelas regras de redirects.)
        { source: `/:root(${PT_ROOT})/:rest*`, destination: NOT_FOUND },
        // Atenção: as rewrites se encadeiam (/blog -> /pt/blog continua sendo
        // testada), por isso as URLs válidas de /pt ficam fora desta regra.
        { source: `/:lang(${OTHER_LOCALES})/:rest+`, destination: NOT_FOUND },
        { source: `/pt/:rest((?!(?:${PT_VALID})$).+)`, destination: NOT_FOUND },
      ],
    };
  },
};

export default nextConfig;
