
"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import {
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaGithub,
} from "react-icons/fa6";
import Image from "next/image";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useI18n, whatsappLink } from "@/i18n/I18nProvider";
import { useSectionHref } from "@/i18n/useSectionHref";

/** Links internos em pt-BR (páginas de serviço, locais e conteúdo). */
const ptSolutions = [
  { label: "Criação de Sites Institucionais", href: "/criacao-de-sites-institucionais" },
  { label: "Landing Pages de Alta Conversão", href: "/criacao-de-landing-pages" },
  { label: "Sistemas Web Sob Medida", href: "/desenvolvimento-de-sistemas-web" },
  { label: "Loja Virtual", href: "/criacao-de-loja-virtual" },
  { label: "Redesign & UI/UX", href: "/redesign-de-sites" },
  { label: "Otimização de Velocidade", href: "/otimizacao-de-velocidade-de-sites" },
  { label: "Sites em Vitória da Conquista", href: "/criacao-de-sites-vitoria-da-conquista" },
];

const ptExtraNavigation = [
  { label: "Portfólio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
];

const navigationLinks = [
  { key: "home", href: "#inicio" },
  { key: "services", href: "#servicos" },
  { key: "about", href: "#sobre" },
  { key: "process", href: "#processo" },
  { key: "reviews", href: "#depoimentos" },
  { key: "contact", href: "#contato" },
] as const;


function WhatsAppButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-7 right-7 z-[90] flex h-[60px] w-[60px] items-center justify-center rounded-full max-sm:bottom-5 max-sm:right-5 max-sm:h-[56px] max-sm:w-[56px]"
    >
      {/* Pista circular com luz neon giratória */}
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
        <span
          className="absolute -inset-1 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-safe:group-hover:animate-[spin_1.5s_linear_infinite]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 290deg, rgba(0,229,240,0.12) 310deg, #00e5f0 345deg, #ffffff 355deg, transparent 360deg)",
          }}
        />
      </span>

      {/* Contorno fixo */}
      <span className="pointer-events-none absolute inset-0 rounded-full border border-[#00e5f0]/65" />

      {/* Fundo escuro cobrindo o centro da animação */}
      <span className="absolute inset-[2px] rounded-full bg-[#061827] transition-colors duration-300 group-hover:bg-[#0a2534]" />

      {/* Luz suave acompanhando a borda */}
      <span className="pointer-events-none absolute -inset-[4px] rounded-full opacity-0 blur-[7px] transition-opacity duration-300 group-hover:opacity-60">
        <span
          className="absolute inset-0 rounded-full motion-safe:group-hover:animate-[spin_1.5s_linear_infinite]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(0,229,240,0.25) 330deg, #00e5f0 355deg, transparent 360deg)",
          }}
        />
      </span>

      {/* Ícone WhatsApp */}
      <FaWhatsapp className="relative z-10 h-[27px] w-[27px] text-[#00e5f0] transition-transform duration-300 group-hover:scale-110" />
    </a>
  );
}


export default function Footer({
  whatsappMessage,
}: {
  /** Mensagem pré-preenchida do WhatsApp específica da página. */
  whatsappMessage?: string;
} = {}) {
  const { dict, locale } = useI18n();
  const { sectionHref } = useSectionHref();
  const t = dict.footer;
  const WHATSAPP_URL = whatsappLink(whatsappMessage ?? dict.whatsapp.startProject);
  const navigation = [
    ...navigationLinks.map((link) => ({
      label: t.navigation[link.key],
      href: sectionHref(link.href),
    })),
    ...(locale === "pt" ? ptExtraNavigation : []),
  ];
  const solutions =
    locale === "pt"
      ? ptSolutions
      : t.solutions.map((label) => ({ label, href: sectionHref("#servicos") }));
  const reducedMotion = useReducedMotion();

  return (
    <>
      <footer
        id="rodape"
        className="relative border-t border-white/[0.08] bg-[#0d1726] text-white"
      >
        <div className="mx-auto w-full max-w-[1100px] px-6 pt-[78px] pb-8 sm:px-8 lg:px-0">
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_0.9fr_1.15fr] md:gap-12 lg:gap-16"
          >
            {/* Coluna 1 */}
            <div>
              <a href={sectionHref("#inicio")} className="inline-flex" aria-label={`${dict.header.homeAria}`}>
                <Image
                  src="/logo-agave.png"
                  alt="Ágave Lab"
                  width={190}
                  height={70}
                  className="h-auto w-[180px] object-contain"
                />
              </a>

              <p className="mt-5 max-w-[340px] text-[15px] leading-[1.65] text-[#aabbd5]">
                {t.tagline}
              </p>

              <div className="mt-7 flex flex-col gap-4">
                <a
                  href="mailto:contato@agavelab.com.br"
                  className="flex items-center gap-3 text-[14px] font-medium text-white transition-colors hover:text-[#00e5f0]"
                >
                  <Mail
                    size={16}
                    className="shrink-0 text-[#00e5f0]"
                  />
                  contato@agavelab.com.br
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[14px] font-medium text-white transition-colors hover:text-[#00e5f0]"
                >
                  <FaWhatsapp
                    size={17}
                    className="shrink-0 text-[#00e5f0]"
                  />
                  +55 (77) 98131-5730
                </a>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <a
                  href="https://www.instagram.com/agavelab.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#223047] bg-[#060e1b] text-white transition-all duration-300 hover:border-[#00e5f0] hover:text-[#00e5f0]"
                >
                  <FaInstagram size={17} />
                </a>

                <a
                  href="https://www.linkedin.com/company/agavelab"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#223047] bg-[#060e1b] text-white transition-all duration-300 hover:border-[#00e5f0] hover:text-[#00e5f0]"
                >
                  <FaLinkedinIn size={17} />
                </a>

                <a
                  href="https://github.com/igorsposito"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#223047] bg-[#060e1b] text-white transition-all duration-300 hover:border-[#00e5f0] hover:text-[#00e5f0]"
                  >
                  <FaGithub size={17} />
                  </a>
              </div>
            </div>

            {/* Coluna 2 */}
            <div className="hidden md:block">
             <h3 className="mb-6 text-[18px] font-semibold tracking-[-0.03em]">
                 {t.navigationTitle}
              </h3>

              <ul className="flex flex-col gap-[17px]">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-[14px] text-[#aabbd5] transition-colors duration-300 hover:text-white"
                    >
                      {item.label}
                      <ArrowUpRight
                        size={12}
                        className="text-[#00e5f0] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coluna 3 */}
            <div className="hidden md:block">
                <h3 className="mb-6 text-[18px] font-semibold tracking-[-0.03em]">
                    {t.solutionsTitle}
              </h3>

              <ul className="flex flex-col gap-[17px]">
                {solutions.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-[14px] text-[#aabbd5] transition-colors duration-300 hover:text-white"
                    >
                      {item.label}
                      <ArrowUpRight
                        size={12}
                        className="text-[#00e5f0] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Copyright */}
          <div className="mt-[60px] flex flex-col gap-4 border-t border-white/[0.09] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] tracking-[0.01em] text-[#aabbd5]">
              {t.rights}
            </p>

            <p className="text-[13px] tracking-[0.01em] text-[#aabbd5]">
              {t.location}
            </p>

            <p className="text-[13px] tracking-[0.01em] text-[#aabbd5]">
              CNPJ: 51.801.455/0001-47
            </p>
          </div>
        </div>
      </footer>

      <LanguageSwitcher />
      <WhatsAppButton href={WHATSAPP_URL} label={t.whatsappAria} />
    </>
  );
}
