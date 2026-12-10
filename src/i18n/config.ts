export const locales = ["pt", "en", "es", "fr", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Valor do atributo <html lang> e de hreflang. */
export const htmlLang: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
  es: "es",
  fr: "fr",
  de: "de",
};

/** Locale usado no Open Graph. */
export const ogLocale: Record<Locale, string> = {
  pt: "pt_BR",
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
};

/** Países de língua portuguesa. */
const portugueseCountries = new Set([
  "BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL", "MO",
]);

/** Países de língua espanhola. */
const spanishCountries = new Set([
  "ES", "MX", "AR", "CO", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO",
  "HN", "PY", "SV", "NI", "CR", "PA", "UY", "PR", "GQ",
]);

/** Países de língua francesa. */
const frenchCountries = new Set([
  "FR", "BE", "LU", "MC", "SN", "CI", "CM", "ML", "BF", "NE", "TG", "BJ",
  "GA", "CG", "CD", "MG", "HT", "GN", "TD", "CF", "BI", "DJ", "KM", "SC",
  "MA", "DZ", "TN", "NC", "PF", "RE", "GP", "MQ", "GF",
]);

/** Países de língua alemã (Suíça: alemão é a língua majoritária). */
const germanCountries = new Set(["DE", "AT", "CH", "LI"]);

/** Idioma a partir do código ISO do país (ex.: "BR", "AR", "US"). */
export function localeFromCountry(country: string | null | undefined): Locale | null {
  if (!country) return null;
  const code = country.toUpperCase();
  if (portugueseCountries.has(code)) return "pt";
  if (spanishCountries.has(code)) return "es";
  if (frenchCountries.has(code)) return "fr";
  if (germanCountries.has(code)) return "de";
  return "en";
}

/** Idioma a partir do cabeçalho Accept-Language do navegador. */
export function localeFromAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;

  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of preferred) {
    const base = tag.split("-")[0];
    if (hasLocale(base)) return base;
  }

  return null;
}
