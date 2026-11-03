
import type { Metadata, Viewport } from "next";
import { Lexend, Fira_Code } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
  weight: ["300", "400", "500"],
});

const siteUrl = "https://www.agavelab.com.br";

const siteName = "Ágave Lab";

const siteDescription =
  "A Ágave Lab é um estúdio brasileiro de desenvolvimento web. Criamos sites profissionais, landing pages de alta conversão, plataformas e sistemas sob medida para empresas de todo o Brasil.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Ágave Lab | Desenvolvimento de Sites e Landing Pages",
    template: "%s | Ágave Lab",
  },

  description: siteDescription,

  applicationName: siteName,

  keywords: [
    "Ágave Lab",
    "Agave Lab Brasil",
    "desenvolvimento de sites",
    "criação de sites profissionais",
    "landing pages",
    "desenvolvimento web",
    "sistemas sob medida",
    "Next.js",
    "estúdio de desenvolvimento web",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName,
    title: "Ágave Lab | Desenvolvimento Web & Experiências Digitais",
    description:
      "Transformamos ideias em experiências digitais. Sites, landing pages e sistemas modernos para marcas que querem crescer.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ágave Lab — Estúdio de Desenvolvimento Web",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Ágave Lab | Desenvolvimento Web",
    description:
      "Sites, landing pages e sistemas desenvolvidos para transformar presença digital em oportunidades.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: [
      {
        url: "/favicon.png?v=2",
        type: "image/png",
        sizes: "any",
      },
    ],
    shortcut: "/favicon.png?v=2",
    apple: "/favicon.png?v=2",
  },

  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050B14",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Ágave Lab",
  alternateName: "Agave Lab Brasil",
  url: siteUrl,
  logo: `${siteUrl}/logo-agave.png`,
  image: `${siteUrl}/og-image.png`,
  description:
    "Estúdio brasileiro especializado em desenvolvimento de sites, landing pages e sistemas web sob medida, com atendimento remoto para todo o Brasil.",
  telephone: "+55-77-98131-5730",
  areaServed: {
    "@type": "Country",
    name: "Brasil",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-77-98131-5730",
    contactType: "sales",
    areaServed: "BR",
    availableLanguage: "pt-BR",
  },
  sameAs: [
    "https://www.instagram.com/agavelab.dev/",
    "https://www.linkedin.com/company/agavelab",
    "https://github.com/igorsposito/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${lexend.variable} ${firaCode.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        {children}

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
