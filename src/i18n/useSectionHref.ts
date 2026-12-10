"use client";

import { usePathname } from "next/navigation";

import { useI18n } from "./I18nProvider";

/**
 * Links para seções da home ("#sobre"): na própria home viram âncora;
 * nas outras páginas apontam para a home do idioma ("/pt#sobre").
 */
export function useSectionHref() {
  const { locale } = useI18n();
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === `/${locale}`;

  return {
    isHome,
    homeHref: `/${locale}`,
    sectionHref: (hash: string) => (isHome ? hash : `/${locale}${hash}`),
  };
}
