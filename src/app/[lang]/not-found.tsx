"use client";

import Header from "@/components/Header";
import NotFoundView from "@/components/notfound/NotFoundView";
import { useI18n } from "@/i18n/I18nProvider";
import { notFoundText } from "@/i18n/notFound";

/** 404 dentro de um idioma válido (/pt/..., /en/...). Status 404 + noindex automáticos. */
export default function NotFound() {
  const { locale } = useI18n();

  return (
    <>
      <title>{notFoundText[locale].metaTitle}</title>
      <meta name="robots" content="noindex" />
      <Header />
      <main>
        <NotFoundView locale={locale} />
      </main>
    </>
  );
}
