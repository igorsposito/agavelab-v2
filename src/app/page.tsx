
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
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
          aria-label="Serviços — em desenvolvimento"
        />

        <section
          id="projetos"
          className="anchor-placeholder"
          aria-label="Projetos — em desenvolvimento"
        />
      </main>
    </>
  );
}
