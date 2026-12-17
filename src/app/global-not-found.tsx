import type { Metadata } from "next";
import { Lexend, Fira_Code } from "next/font/google";
import "./globals.css";

import GlobalNotFoundContent from "@/components/notfound/GlobalNotFoundContent";
import Preloader from "@/components/intro/Preloader";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
  weight: ["300", "400", "600"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
  weight: ["300"],
});

export const metadata: Metadata = {
  title: "Página não encontrada | Ágave Lab",
  robots: { index: false, follow: true },
  icons: { icon: "/favicon.png?v=2" },
};

/** 404 para endereços fora de qualquer rota (ex.: idioma inválido). */
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${lexend.variable} ${firaCode.variable}`}>
      <body className="bg-[#050b18] antialiased">
        <Preloader />
        <GlobalNotFoundContent />
      </body>
    </html>
  );
}
