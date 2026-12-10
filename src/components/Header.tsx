"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  House,
  Layers3,
  Menu,
  UserRound,
  X,
  Workflow,
  Star,
  MessageCircle,
} from "lucide-react";

import { useI18n, whatsappLink } from "@/i18n/I18nProvider";
import { useSectionHref } from "@/i18n/useSectionHref";

const sections = [
  { key: "home", href: "#inicio", icon: House },
  { key: "about", href: "#sobre", icon: UserRound },
  { key: "services", href: "#servicos", icon: Layers3 },
  { key: "process", href: "#processo", icon: Workflow },
  { key: "reviews", href: "#depoimentos", icon: Star },
  { key: "contact", href: "#contato", icon: MessageCircle },
] as const;

const spring = { type: "spring" as const, stiffness: 260, damping: 28 };

export default function Header() {
  const { dict } = useI18n();
  const { isHome, sectionHref } = useSectionHref();
  const t = dict.header;
  const links = sections.map((section) => ({ ...section, label: t.nav[section.key] }));
  const whatsapp = whatsappLink(dict.whatsapp.project);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState("#inicio");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      const isScrolled = window.scrollY > 160;
      setScrolled(isScrolled);
      if (!isScrolled) setSidebarExpanded(false);

      let current = "#inicio";
      for (const link of sections) {
        const section = document.querySelector(link.href);
        if (
          section &&
          section.getBoundingClientRect().top <= window.innerHeight * 0.35
        ) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      {/* Desktop horizontal: centered by a full-width anchor; Motion never touches translateX */}
      <AnimatePresence initial={false}>
        {!scrolled && (
          <motion.header
            key="horizontal-header"
            className="agave-transform-header"
            initial={false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: -24,
              scale: 0.97,
              transition: { duration: 0.26 },
            }}
            transition={{ duration: 0.4 }}
          >
            <div className="agave-transform-shell">
              <a href={sectionHref("#inicio")} className="agave-transform-logo" aria-label={t.homeAria}>
                <Image src="/logo-agave.png" alt="Ágave Lab" width={165} height={65} priority />
              </a>

              <nav aria-label={t.mainNav} className="agave-transform-nav">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={sectionHref(link.href)}
                    className={isHome && activeSection === link.href ? "is-active" : ""}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="agave-transform-cta"
              >
                {t.cta} <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Fixed left anchor handles centering; Motion animates only the inner sidebar */}
      <AnimatePresence initial={false}>
        {scrolled && (
          <div
            key="sidebar-anchor"
            className="agave-sidebar-anchor"
            style={{
              position: "fixed",
              zIndex: 100,
              left: 24,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            <motion.aside
              className="agave-floating-sidebar"
              initial={reducedMotion ? false : { opacity: 0, x: -35, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1, width: sidebarExpanded ? 232 : 66 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -35, scale: 0.9 }}
              transition={reducedMotion ? { duration: 0 } : spring}
              onMouseEnter={() => setSidebarExpanded(true)}
              onMouseLeave={() => setSidebarExpanded(false)}
            >
              <div className="agave-sidebar-top">
                <a href={sectionHref("#inicio")} aria-label={t.homeAria}>
                  <span className="agave-sidebar-mark">a.</span>
                </a>
                <button
                  type="button"
                  className="agave-sidebar-toggle"
                  onClick={() => setSidebarExpanded((value) => !value)}
                  aria-label={sidebarExpanded ? t.collapse : t.expand}
                  aria-expanded={sidebarExpanded}
                >
                  {sidebarExpanded ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
                </button>
              </div>

              <div className="agave-sidebar-divider" />
              <nav aria-label={t.sideNav}>
                {links.map((link) => {
                  const Icon = link.icon;
                  const active = isHome && activeSection === link.href;
                  return (
                    <a
                      key={link.href}
                      href={sectionHref(link.href)}
                      className={`agave-sidebar-link ${active ? "is-active" : ""}`}
                      title={sidebarExpanded ? undefined : link.label}
                    >
                      <Icon size={19} strokeWidth={1.65} />
                      <AnimatePresence initial={false}>
                        {sidebarExpanded && (
                          <motion.span
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -8 }}
                            transition={{ duration: 0.18 }}
                          >
                            {link.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {active && <span className="agave-sidebar-active-dot" />}
                    </a>
                  );
                })}
              </nav>
              <div className="agave-sidebar-divider" />
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="agave-sidebar-contact"
                title={sidebarExpanded ? undefined : t.cta}
              >
                <ArrowUpRight size={19} />
                <AnimatePresence initial={false}>
                  {sidebarExpanded && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.18 }}
                    >
                      {t.cta}
                    </motion.span>
                  )}
                </AnimatePresence>
              </a>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile: original navigation retained */}
      <header className="site-header agave-mobile-header">
        <div className="header-shell">
          <a
            href={sectionHref("#inicio")}
            className="header-brand"
            aria-label={t.homeAria}
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/logo-agave.png"
              alt="Ágave Lab"
              width={165}
              height={65}
              priority
              className="header-logo"
            />
          </a>
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-navigation"
            aria-label={t.mobileNav}
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((link) => (
              <a key={link.href} href={sectionHref(link.href)} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-contact"
              onClick={() => setMenuOpen(false)}
            >
              {t.cta} <ArrowUpRight size={18} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
