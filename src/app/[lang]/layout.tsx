
import type { Metadata, Viewport } from "next";
import { Lexend, Fira_Code } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { notFound } from "next/navigation";
import "../globals.css";

import {
  defaultLocale,
  hasLocale,
  htmlLang,
  locales,
  ogLocale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/I18nProvider";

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

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const { meta } = await getDictionary(lang);

  return {
    metadataBase: new URL(siteUrl),

    title: {
      default: meta.title,
      template: "%s | Ágave Lab",
    },

    description: meta.description,

    applicationName: siteName,

    keywords: meta.keywords,

    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(
          locales.map((locale) => [htmlLang[locale], `/${locale}`])
        ),
        "x-default": `/${defaultLocale}`,
      },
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
      locale: ogLocale[lang],
      alternateLocale: locales
        .filter((locale) => locale !== lang)
        .map((locale) => ogLocale[locale]),
      url: `${siteUrl}/${lang}`,
      siteName,
      title: meta.ogTitle,
      description: meta.ogDescription,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 676,
          alt: meta.ogImageAlt,
          type: "image/jpeg",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: meta.twitterTitle,
      description: meta.twitterDescription,
      images: ["/og-image.jpg"],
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
}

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
  image: `${siteUrl}/og-image.jpg`,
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

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <html
      lang={htmlLang[lang]}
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

        <I18nProvider locale={lang} dict={dict}>
          {children}
        </I18nProvider>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
