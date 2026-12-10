
import { notFound } from "next/navigation";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import JsonLd from "@/components/seo/JsonLd";
import { reviews } from "@/content/reviews";
import { reviewsLd } from "@/lib/seo";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { page } = await getDictionary(lang);

  return (
    <>
      <JsonLd data={reviewsLd(reviews)} />
      <Header />

      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <FinalCTA />
        <Footer />

        <section
          id="servicos"
          className="anchor-placeholder"
          aria-label={page.servicesPlaceholder}
        />

        <section
          id="projetos"
          className="anchor-placeholder"
          aria-label={page.projectsPlaceholder}
        />
      </main>
    </>
  );
}
