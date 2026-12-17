import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import Header from "@/components/Header";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import RevealObserver from "@/components/content/RevealObserver";
import RichText from "@/components/content/RichText";
import JsonLd from "@/components/seo/JsonLd";
import type { Block, Crumb, Faq, Section } from "@/content/types";
import { breadcrumbLd, faqLd } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";

/** Fundos alternados da paleta da marca: cada seção contrasta com a anterior. */
const sectionBackgrounds = ["bg-[#07111f]", "bg-[#050b18]"] as const;

const delay = (index: number) => ({ transitionDelay: `${Math.min(index, 6) * 80}ms` });

function BlockView({ block, index }: { block: Block; index: number }) {
  switch (block.type) {
    case "p":
      return (
        <p className="agave-reveal" style={delay(index)}>
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return (
        <h3 className="agave-reveal" style={delay(index)}>
          {block.text}
        </h3>
      );
    case "list":
      return (
        <ul className="agave-reveal" style={delay(index)}>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "cards":
      return (
        <div className="not-prose mt-8 grid gap-4 sm:grid-cols-2">
          {block.items.map((card, cardIndex) => (
            <div
              key={card.title}
              style={delay(cardIndex)}
              className="agave-reveal agave-card rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6"
            >
              <h3 className="text-[17px] font-medium tracking-[-0.02em] text-white">
                {card.title}
              </h3>
              <p className="mt-3 text-[14px] font-light leading-[1.8] text-slate-400">
                <RichText text={card.text} />
              </p>
            </div>
          ))}
        </div>
      );
  }
}

export function ContentSection({
  section,
  index,
}: {
  section: Section;
  index: number;
}) {
  return (
    <section className={`${sectionBackgrounds[index % 2]} py-20 text-white sm:py-24`}>
      <div className="mx-auto w-full max-w-[1100px] px-6 sm:px-10 lg:px-8">
        <h2 className="agave-reveal max-w-[820px] text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.05em]">
          {section.title}
        </h2>
        <div className="agave-prose mt-8 max-w-[820px]">
          {section.blocks.map((block, blockIndex) => (
            <BlockView key={blockIndex} block={block} index={blockIndex} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ faq, background }: { faq: Faq[]; background: string }) {
  return (
    <section className={`${background} py-20 text-white sm:py-24`}>
      <div className="mx-auto w-full max-w-[1100px] px-6 sm:px-10 lg:px-8">
        <h2 className="agave-reveal text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.05em]">
          Perguntas frequentes
        </h2>
        <div className="mt-10 max-w-[860px] divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {faq.map((item, index) => (
            <details key={item.q} className="agave-reveal agave-faq group" style={delay(index)}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[16px] font-medium tracking-[-0.02em] text-white transition-colors hover:text-[#00e5f0] sm:text-[17px]">
                <h3 className="font-medium">{item.q}</h3>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-[#00e5f0] transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="pb-6 text-[15px] font-light leading-[1.85] text-slate-300">
                <RichText text={item.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedLinks({
  links,
  background,
  title = "Veja também",
}: {
  links: { label: string; href: string }[];
  background: string;
  title?: string;
}) {
  return (
    <section className={`${background} py-16 text-white sm:py-20`}>
      <div className="mx-auto w-full max-w-[1100px] px-6 sm:px-10 lg:px-8">
        <h2 className="agave-reveal text-[22px] font-semibold tracking-[-0.04em]">{title}</h2>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link, index) => (
            <li key={link.href} className="agave-reveal" style={delay(index)}>
              <Link
                href={link.href}
                className="agave-card group flex h-full items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 text-[14px] text-slate-300 transition-colors hover:border-cyan-300/30 hover:text-white"
              >
                {link.label}
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[#00e5f0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type ContentPageProps = {
  crumbs: Crumb[];
  h1: string;
  intro: string;
  /** Linha extra abaixo da introdução (ex.: data do artigo). */
  meta?: ReactNode;
  sections?: Section[];
  faq?: Faq[];
  related?: { label: string; href: string }[];
  whatsappMessage: string;
  ctaLabel?: string;
  /** Conteúdo extra logo após a hero (listas do blog, portfólio…). */
  children?: ReactNode;
  /** JSON-LD adicional da página (Service, BlogPosting…). */
  jsonLd?: object[];
};

/**
 * Modelo das páginas em pt-BR (serviços, SEO local, blog, portfólio).
 * Reaproveita Header, FinalCTA e Footer da home para manter o visual.
 */
export default function ContentPage({
  crumbs,
  h1,
  intro,
  meta,
  sections = [],
  faq = [],
  related = [],
  whatsappMessage,
  ctaLabel = "Solicitar orçamento pelo WhatsApp",
  children,
  jsonLd = [],
}: ContentPageProps) {
  // Se houver conteúdo extra após a hero, ele ocupa a cor seguinte.
  const offset = children ? 1 : 0;
  const afterSections = sections.length + offset;
  const faqBackground = sectionBackgrounds[afterSections % 2];
  const relatedBackground = sectionBackgrounds[(afterSections + (faq.length ? 1 : 0)) % 2];

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      {faq.length > 0 && <JsonLd data={faqLd(faq)} />}
      {jsonLd.map((data, index) => (
        <JsonLd key={index} data={data} />
      ))}

      <Header />

      <main className="font-agave">
        {/* Hero da página: animação em CSS, visível antes do JavaScript */}
        <section className="relative isolate overflow-hidden bg-[#050b18] pb-20 pt-[132px] text-white sm:pb-24 sm:pt-[170px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-[18%] -top-[40%] h-[700px] w-[700px] rounded-full bg-[#083c59]/25 blur-[130px]" />
            <div
              className="absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(109,183,206,0.11) 1px, transparent 1px), linear-gradient(90deg, rgba(109,183,206,0.11) 1px, transparent 1px)",
                backgroundSize: "76px 76px",
                maskImage: "radial-gradient(ellipse at 70% 40%, black, transparent 75%)",
              }}
            />
          </div>

          <div className="relative mx-auto w-full max-w-[1100px] px-6 sm:px-10 lg:px-8">
            <div className="agave-rise">
              <Breadcrumbs items={crumbs} />
            </div>

            <h1
              style={{ "--rise-delay": "0.08s" } as React.CSSProperties}
              className="agave-rise max-w-[900px] text-[clamp(2.25rem,5.6vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.07em]"
            >
              {h1}
            </h1>

            <p
              style={{ "--rise-delay": "0.18s" } as React.CSSProperties}
              className="agave-rise mt-7 max-w-[720px] text-[16px] font-light leading-[1.9] text-slate-300 sm:text-[18px]"
            >
              <RichText text={intro} />
            </p>

            {meta && (
              <div style={{ "--rise-delay": "0.22s" } as React.CSSProperties} className="agave-rise mt-5 text-[13px] text-slate-500">
                {meta}
              </div>
            )}

            <div style={{ "--rise-delay": "0.28s" } as React.CSSProperties} className="agave-rise mt-10">
              <a
                href={whatsappUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[56px] items-center justify-center gap-4 rounded-full bg-[#00e5f0] px-7 text-[14px] font-semibold !text-[#061321] shadow-[0_12px_45px_rgba(0,229,240,0.18)] transition-all duration-300 hover:bg-[#67f5fa] hover:shadow-[0_15px_55px_rgba(0,229,240,0.3)]"
              >
                {ctaLabel}
                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </section>

        {children}

        {sections.map((section, index) => (
          <ContentSection key={section.title} section={section} index={index + offset} />
        ))}

        {faq.length > 0 && <FaqSection faq={faq} background={faqBackground} />}

        {related.length > 0 && <RelatedLinks links={related} background={relatedBackground} />}

        <FinalCTA />
        <Footer whatsappMessage={whatsappMessage} />
      </main>

      <RevealObserver />
    </>
  );
}
