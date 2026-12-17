"use client";

import { useEffect } from "react";

/** Tempo da tela de carregamento: a entrada do topo da página espera por ela. */
export const INTRO_MS = 1300;

/**
 * Depois da tela de carregamento, zera o atraso de entrada (--intro) para
 * que as páginas abertas por navegação interna animem na hora.
 */
export default function IntroClock() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.documentElement.style.setProperty("--intro", "0s");
    }, INTRO_MS + 400);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
