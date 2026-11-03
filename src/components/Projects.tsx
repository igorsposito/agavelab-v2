
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ArrowRight, Monitor } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const projects = [
  {
    number: "01",
    title: "Dra. Natália Coutinho",
    category: "Landing Page · Tricologia Capilar",
    description:
      "Uma experiência digital sofisticada, pensada para valorizar a identidade profissional e aproximar pacientes.",
    image: "/projects/natalia.png",
    featured: true,
    link: "",
  },
  {
    number: "02",
    title: "BBC Corporation",
    category: "Site Institucional · Corporativo",
    description:
      "Uma presença digital moderna para apresentar negócios, conexões e oportunidades com autoridade.",
    image: "/projects/bbc.png",
    featured: false,
    link: "",
  },
  {
    number: "03",
    title: "Ágave Imobiliária",
    category: "Plataforma Demonstrativa · Imobiliário",
    description:
      "Uma experiência de navegação com catálogo de imóveis, filtros inteligentes e interfaces intuitivas.",
    image: "/projects/imobiliaria.png",
    featured: false,
    link: "",
  },
];

type Project = (typeof projects)[number];

function ProjectImage({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b2032]">
      {!failed ? (
        <Image
          src={project.image}
          alt={`Prévia do projeto ${project.title}`}
          fill
          sizes={
            project.featured
              ? "(min-width: 1024px) 80vw, 100vw"
              : "(min-width: 1024px) 45vw, 100vw"
          }
          className="object-cover object-top transition-transform duration-[1100ms] ease-out group-hover:scale-[1.045]"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,#173e53_0%,#091725_70%)]">
          <Monitor size={46} strokeWidth={1} className="text-cyan-300/40" />
          <span className="text-center text-sm text-slate-400">
            {project.title}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06111f]/40 via-transparent to-transparent" />
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 55, scale: 0.98 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, delay: index * 0.08, ease }}
      className={`group min-w-0 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#102335] shadow-[0_25px_75px_rgba(0,0,0,0.2)] sm:rounded-[30px] ${
          project.featured
            ? "aspect-[1.25] sm:aspect-[1.9] lg:aspect-[2.25]"
            : "aspect-[1.15] sm:aspect-[1.45]"
        }`}
      >
        <ProjectImage project={project} />

        <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/[0.04]" />

        <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#071523]/55 px-4 py-2 font-mono text-[11px] text-white backdrop-blur-xl sm:left-6 sm:top-6">
          {project.number} / 03
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visualizar projeto ${project.title}`}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#071523]/60 text-white backdrop-blur-xl transition-all duration-300 hover:bg-[#00e5f0] hover:text-[#06111f] sm:right-6 sm:top-6"
          >
            <ArrowUpRight size={20} />
          </a>
        )}
      </div>

      <div className="flex flex-col gap-4 px-1 pt-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:pt-7">
        <div className="min-w-0">
          <p className="mb-2 text-[12px] text-[#00e5f0]">
            {project.category}
          </p>
          <h3 className="text-[clamp(1.55rem,2.6vw,2.6rem)] font-semibold leading-tight tracking-[-0.055em]">
            {project.title}
          </h3>
        </div>

        <p className="max-w-[390px] text-[13px] font-light leading-[1.85] text-slate-400 sm:text-[14px]">
          {project.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="projetos"
      className="relative isolate overflow-hidden bg-[#050d19] py-24 text-white sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-[250px] top-[20%] h-[650px] w-[650px] rounded-full bg-cyan-500/[0.045] blur-[140px]" />
        <div className="absolute -right-[300px] bottom-[-10%] h-[750px] w-[750px] rounded-full bg-blue-500/[0.07] blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease }}
          className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <h2 className="max-w-[850px] text-[clamp(2.5rem,5vw,5.3rem)] font-semibold leading-[1.08] tracking-[-0.075em]">
            Projetos que traduzem
            <span className="block text-[#00e5f0]">
              ideias em experiências.
            </span>
          </h2>

          <p className="max-w-[350px] text-[14px] font-light leading-[1.85] text-slate-400 sm:text-[16px]">
            Cada projeto é uma oportunidade de unir identidade,
            estratégia e tecnologia em algo único.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-2 lg:gap-y-20">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mt-16 flex flex-col gap-5 border-t border-white/[0.1] pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-24"
        >
          <p className="max-w-[500px] text-[14px] text-slate-400">
            O próximo projeto que vamos transformar pode ser o seu.
          </p>

          <a
            href={
              "https://wa.me/5577981315730?text=" +
              encodeURIComponent(
                "Olá! Vim pelo site da Ágave Lab, conheci os projetos e gostaria de conversar sobre o meu."
              )
            }
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 self-start text-[14px] font-medium text-[#00e5f0] transition-colors hover:text-white"
          >
            Vamos conversar sobre seu projeto?
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
