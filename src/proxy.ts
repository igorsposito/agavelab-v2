import { NextResponse, type NextRequest } from "next/server";

import {
  defaultLocale,
  hasLocale,
  LOCALE_COOKIE,
  localeFromAcceptLanguage,
  localeFromCountry,
  type Locale,
} from "@/i18n/config";

/**
 * Ordem de prioridade:
 * 1. Idioma escolhido manualmente pelo visitante (cookie do seletor de bandeiras)
 * 2. País de acesso (geolocalização por IP da Vercel)
 * 3. Idioma do navegador (Accept-Language)
 * 4. Português
 */
function detectLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && hasLocale(saved)) return saved;

  return (
    localeFromCountry(request.headers.get("x-vercel-ip-country")) ??
    localeFromAcceptLanguage(request.headers.get("accept-language")) ??
    defaultLocale
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const firstSegment = pathname.split("/")[1] ?? "";
  if (hasLocale(firstSegment)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${detectLocale(request)}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  // A resposta varia conforme país/idioma: evita que um CDN reutilize o redirect errado.
  response.headers.set("Vary", "Cookie, Accept-Language, X-Vercel-IP-Country");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  // Ignora arquivos internos do Next, da Vercel e qualquer arquivo com extensão
  // (imagens, vídeo, robots.txt, sitemap.xml, favicon...).
  matcher: ["/((?!_next|_vercel|api|.*\\..*).*)"],
};
