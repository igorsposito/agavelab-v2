import { ArrowUpRight, Home } from "lucide-react";

import type { Locale } from "@/i18n/config";
import { notFoundText, ptNotFoundLinks } from "@/i18n/notFound";
import { whatsappUrl } from "@/lib/site";

/**
 * Conteúdo da 404 (sem dependências do layout de idioma), usado pela
 * not-found de /[lang] e pela global-not-found.
 */
export default function NotFoundView({ locale }: { locale: Locale }) {
  const t = notFoundText[locale];
  const home = `/${locale}`;
  const links = [
    ...(locale === "pt" ? ptNotFoundLinks : []),
    ...t.links.map((link) => ({ label: link.label, href: `${home}${link.hash}` })),
  ];

  return (
    <section className="font-agave relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#050b18] py-32 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-[18%] -top-[30%] h-[750px] w-[750px] rounded-full bg-[#083c59]/25 blur-[130px]" />
        <div className="absolute -bottom-[40%] -left-[20%] h-[700px] w-[700px] rounded-full bg-[#10265a]/20 blur-[150px]" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(109,183,206,0.11) 1px, transparent 1px), linear-gradient(90deg, rgba(109,183,206,0.11) 1px, transparent 1px)",
            backgroundSize: "76px 76px",
            maskImage: "radial-gradient(ellipse at 50% 50%, black, transparent 75%)",
          }}
        />
        <p className="font-agave-code absolute right-[6%] top-1/2 hidden -translate-y-1/2 select-none text-[clamp(10rem,24vw,22rem)] font-light leading-none tracking-[-0.08em] text-[#00e5f0]/[0.06] lg:block">
          404
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-[1100px] px-6 sm:px-10 lg:px-8">
        <h1 className="agave-rise max-w-[760px] text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.03] tracking-[-0.07em]">
          {t.title}
        </h1>
        <p
          style={{ "--rise-delay": "0.12s" } as React.CSSProperties}
          className="agave-rise mt-7 max-w-[600px] text-[16px] font-light leading-[1.9] text-slate-300 sm:text-[18px]"
        >
          {t.message}
        </p>

        <div style={{ "--rise-delay": "0.22s" } as React.CSSProperties} className="agave-rise mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={home}
            className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-[#00e5f0] px-7 text-[14px] font-semibold !text-[#061321] shadow-[0_12px_45px_rgba(0,229,240,0.18)] transition-all duration-300 hover:bg-[#67f5fa]"
          >
            <Home size={18} aria-hidden="true" />
            {t.home}
          </a>
          <a
            href={whatsappUrl(t.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full border border-white/[0.16] bg-white/[0.045] px-7 text-[14px] font-medium !text-white transition-all duration-300 hover:border-cyan-300/35 hover:bg-white/[0.085]"
          >
            {t.whatsapp}
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <nav style={{ "--rise-delay": "0.32s" } as React.CSSProperties} className="agave-rise mt-16" aria-label={t.linksTitle}>
          <h2 className="text-[13px] font-medium text-slate-400">{t.linksTitle}</h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex rounded-full border border-white/[0.1] px-4 py-2 text-[13px] text-slate-300 transition-colors hover:border-cyan-300/35 hover:text-[#00e5f0]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
