
"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Rocket,
  Sparkles,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    number: "01",
    title: "Entendemos sua ideia",
    description:
      "Conhecemos seu negócio, seus objetivos e o que realmente precisa ser resolvido.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Criamos a direção",
    description:
      "Definimos a estrutura, a experiência e a identidade visual do projeto.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Transformamos em realidade",
    description:
      "Desenvolvemos sua solução com atenção aos detalhes, desempenho e responsividade.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Colocamos no mundo",
    description:
      "Revisamos, validamos e preparamos tudo para o lançamento da sua experiência digital.",
    icon: Rocket,
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 35%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 25,
    restDelta: 0.001,
  });

  const lineScale = useTransform(
    smoothProgress,
    [0, 1],
    [0, 1]
  );

  const glowOpacity = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [0.15, 0.45, 0.2]
  );

  const reveal = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section
      ref={sectionRef}
      id="processo"
      className="relative isolate overflow-hidden bg-[#07111f] py-24 text-white sm:py-28 lg:py-36"
    >
      {/* Fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Logo Ágave como marca-d'água */}
<motion.div
  aria-hidden="true"
  className="pointer-events-none absolute -right-[180px] top-[1%] hidden h-[650px] w-[650px] select-none lg:block xl:-right-[220px] xl:h-[800px] xl:w-[800px]"
  initial={reducedMotion ? false : { opacity: 0, x: 70,}}
  whileInView={{ opacity: 1, x: 0, }}
  viewport={{ once: true }}
  transition={{ duration: 1.4, ease }}
>
  <img
    src="/logo-agave.png"
    alt=""
    className="h-full w-full object-contain opacity-[0.09] grayscale blur-[1px]"
  />
</motion.div> 
        <motion.div
          className="absolute left-1/2 top-[45%] h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.065] blur-[150px]"
          style={{
            opacity: reducedMotion ? 0.3 : glowOpacity,
          }}
        />

        <div className="absolute -left-[300px] bottom-[-350px] h-[700px] w-[700px] rounded-full border border-cyan-300/[0.08]" />
        <div className="absolute -left-[180px] bottom-[-230px] h-[460px] w-[460px] rounded-full border border-cyan-300/[0.06]" />

        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,229,240,0.35) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage:
              "radial-gradient(ellipse at center, black 10%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Título */}
        <motion.div
          {...reveal()}
          className="mb-16 max-w-[850px] lg:mb-24"
        >
          <h2 className="text-[clamp(2.5rem,5vw,5.3rem)] font-semibold leading-[1.08] tracking-[-0.075em]">
            Da primeira conversa
            <span className="block text-[#00e5f0]">
              à última linha de código.
            </span>
          </h2>

          <p className="mt-6 max-w-[590px] text-[14px] font-light leading-[1.9] text-slate-400 sm:text-[16px]">
            Cada projeto nasce de uma ideia. Nosso trabalho é
            transformar essa ideia em uma experiência digital
            que faça sentido para o seu negócio.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Linha desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[33px] hidden h-px bg-white/[0.12] lg:block"
          >
            <motion.div
              className="h-full w-full origin-left bg-[#00e5f0] shadow-[0_0_18px_rgba(0,229,240,0.6)]"
              style={{
                scaleX: reducedMotion ? 1 : lineScale,
              }}
            />
          </div>

          {/* Linha mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[27px] top-0 w-px bg-white/[0.12] lg:hidden"
          >
            <motion.div
              className="h-full w-full origin-top bg-[#00e5f0] shadow-[0_0_18px_rgba(0,229,240,0.6)]"
              style={{
                scaleY: reducedMotion ? 1 : lineScale,
              }}
            />
          </div>

          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  {...reveal(index * 0.12)}
                  className="group relative flex gap-6 lg:flex-col lg:gap-0"
                >
                  {/* Marcador */}
                  <div className="relative z-10 flex h-[55px] w-[55px] shrink-0 items-center justify-center rounded-full border border-cyan-300/25 bg-[#102637] shadow-[0_0_0_8px_#07111f] transition-all duration-500 group-hover:border-[#00e5f0] group-hover:bg-[#123748] lg:mb-12 lg:h-[66px] lg:w-[66px]">
                    <Icon
                      size={23}
                      strokeWidth={1.5}
                      className="text-[#00e5f0] transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Conteúdo */}
                  <div className="min-w-0 flex-1 pb-4 lg:pb-0">
                    <span className="font-mono text-[13px] text-cyan-300/55">
                      {step.number}
                    </span>

                    <h3 className="mt-4 max-w-[280px] text-[clamp(1.35rem,2vw,1.85rem)] font-semibold leading-[1.2] tracking-[-0.045em]">
                      {step.title}
                    </h3>

                    <p className="mt-4 max-w-[280px] text-[13px] font-light leading-[1.9] text-slate-400 sm:text-[14px]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Encerramento */}
        <motion.div
          {...reveal(0.1)}
          className="mt-20 flex flex-col gap-6 rounded-[24px] border border-white/[0.1] bg-white/[0.035] p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:mt-28"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300/[0.09] text-[#00e5f0]">
              <Check size={21} />
            </div>

            <div>
              <h3 className="text-[17px] font-semibold tracking-[-0.035em]">
                Seu projeto, do conceito à publicação.
              </h3>
              <p className="mt-2 max-w-[540px] text-[13px] leading-[1.8] text-slate-400">
                Uma experiência de desenvolvimento com clareza,
                atenção aos detalhes e soluções pensadas para você.
              </p>
            </div>
          </div>

          <a
            href={
              "https://wa.me/5577981315730?text=" +
              encodeURIComponent(
                "Olá! Vim pelo site da Ágave Lab e gostaria de conversar sobre o desenvolvimento de um projeto."
              )
            }
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-full bg-[#00e5f0] px-6 text-[13px] font-semibold !text-[#050b14] hover:!text-[#050b14] transition-all duration-300 hover:bg-[#65f5fa] hover:shadow-[0_0_30px_rgba(0,229,240,0.2)] sm:self-auto"
          >
            Iniciar meu projeto
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
