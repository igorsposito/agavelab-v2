"use client";

import { useSyncExternalStore } from "react";

import NotFoundView from "@/components/notfound/NotFoundView";
import { hasLocale, LOCALE_COOKIE, type Locale } from "@/i18n/config";

/** Idioma do visitante: cookie escolhido no seletor > idioma do navegador > pt. */
function detectLocale(): Locale {
  const cookie = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]+)`))?.[1];
  if (cookie && hasLocale(cookie)) return cookie;
  for (const language of navigator.languages ?? [navigator.language]) {
    const base = language.slice(0, 2).toLowerCase();
    if (hasLocale(base)) return base;
  }
  return "pt";
}

const subscribe = () => () => {};

export default function GlobalNotFoundContent() {
  const locale = useSyncExternalStore<Locale>(subscribe, detectLocale, () => "pt");

  return (
    <main>
      <NotFoundView locale={locale} />
    </main>
  );
}
