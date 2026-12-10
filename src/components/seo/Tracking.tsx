"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { track } from "@vercel/analytics";

/**
 * Meta Pixel e Google Analytics 4 só carregam se os IDs existirem nas
 * variáveis de ambiente (NEXT_PUBLIC_META_PIXEL_ID / NEXT_PUBLIC_GA_ID),
 * depois do carregamento da página, para não pesar na performance.
 * Cliques em links do WhatsApp viram conversões nas três ferramentas.
 */
/** ID do Pixel da Ágave Lab (público: aparece no HTML de qualquer forma). */
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1738740324251283";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type TrackingWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

export default function Tracking() {
  const pathname = usePathname();
  const firstPage = useRef(true);

  // Navegação entre páginas sem recarregar: novo PageView no Pixel.
  // (A primeira visualização é enviada pelo próprio script do Pixel.)
  useEffect(() => {
    if (firstPage.current) {
      firstPage.current = false;
      return;
    }
    (window as TrackingWindow).fbq?.("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (!/wa\.me|api\.whatsapp\.com/.test(link.href)) return;

      const w = window as TrackingWindow;
      const page = window.location.pathname;
      track("whatsapp_click", { page });
      w.fbq?.("track", "Contact", { content_name: page });
      w.gtag?.("event", "generate_lead", { method: "whatsapp", page_path: page });
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <>
      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="lazyOnload">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
      {GA_ID && (
        <>
          <Script
            id="ga4-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="lazyOnload"
          />
          <Script id="ga4" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
    </>
  );
}
