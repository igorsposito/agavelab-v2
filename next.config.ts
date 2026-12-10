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
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return localeRedirects();
  },
};

export default nextConfig;
