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
export const portugueseCountriesList = [
  "BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL", "MO",
] as const;

/** Países de língua espanhola. */
export const spanishCountriesList = [
  "ES", "MX", "AR", "CO", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO",
  "HN", "PY", "SV", "NI", "CR", "PA", "UY", "PR", "GQ",
] as const;

/** Países de língua francesa. */
export const frenchCountriesList = [
  "FR", "BE", "LU", "MC", "SN", "CI", "CM", "ML", "BF", "NE", "TG", "BJ",
  "GA", "CG", "CD", "MG", "HT", "GN", "TD", "CF", "BI", "DJ", "KM", "SC",
  "MA", "DZ", "TN", "NC", "PF", "RE", "GP", "MQ", "GF",
] as const;

/** Países de língua alemã (Suíça: alemão é a língua majoritária). */
export const germanCountriesList = ["DE", "AT", "CH", "LI"] as const;
