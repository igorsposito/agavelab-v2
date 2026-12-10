"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";

import { LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

function FlagBR() {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="14" fill="#009C3B" />
      <polygon points="10,1.6 18.2,7 10,12.4 1.8,7" fill="#FFDF00" />
      <circle cx="10" cy="7" r="3.3" fill="#002776" />
      <path d="M6.8 6.3c2.1-.6 4.4-.3 6.4.9" stroke="#fff" strokeWidth=".6" fill="none" />
    </svg>
  );
}

function FlagUS() {
  const stripe = 14 / 13;
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="14" fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={i * 2 * stripe} width="20" height={stripe} fill="#B22234" />
      ))}
      <rect width="8.6" height={stripe * 7} fill="#3C3B6E" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx={1.3 + (i % 4) * 2}
          cy={1.3 + Math.floor(i / 4) * 2.4}
          r=".45"
          fill="#fff"
        />
      ))}
    </svg>
  );
}

function FlagES() {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="14" fill="#AA151B" />
      <rect y="3.5" width="20" height="7" fill="#F1BF00" />
    </svg>
  );
}

function FlagFR() {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="14" fill="#fff" />
      <rect width="6.67" height="14" fill="#002395" />
      <rect x="13.33" width="6.67" height="14" fill="#ED2939" />
    </svg>
  );
}

function FlagDE() {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="4.67" fill="#000" />
      <rect y="4.67" width="20" height="4.67" fill="#DD0000" />
      <rect y="9.33" width="20" height="4.67" fill="#FFCE00" />
    </svg>
  );
}

const flags: Record<Locale, () => React.JSX.Element> = {
  pt: FlagBR,
  en: FlagUS,
  es: FlagES,
  fr: FlagFR,
  de: FlagDE,
};

function Flag({ locale }: { locale: Locale }) {
  const Component = flags[locale];
  return (
    <span className="agave-lang-flag">
      <Component />
    </span>
  );
}

/** Lembra a escolha manual por 1 ano; ela tem prioridade sobre a detecção por país. */
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, dict } = useI18n();
  const router = useRouter();

  function switchLocale(next: Locale) {
    rememberLocale(next);
    router.push(`/${next}${window.location.hash}`);
  }

  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`agave-lang ${className}`}>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={dict.language.label}
            className="agave-lang-menu"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            {locales.map((option) => {
              const selected = option === locale;
              return (
                <li key={option} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    lang={option}
                    className={`agave-lang-option ${selected ? "is-active" : ""}`}
                    onClick={() => {
                      setOpen(false);
                      if (!selected) switchLocale(option);
                    }}
                  >
                    <Flag locale={option} />
                    <span>{dict.language.names[option]}</span>
                    {selected && <Check size={14} className="agave-lang-check" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="agave-lang-bubble"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${dict.language.label}: ${dict.language.names[locale]}`}
      >
        <Flag locale={locale} />
      </button>
    </div>
  );
}
