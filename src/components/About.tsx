

"use client";



import { useRef } from "react";

import Image from "next/image";

import {

  motion,

  useMotionTemplate,

  useMotionValue,

  useReducedMotion,

  useScroll,

  useSpring,

  useTransform,

} from "motion/react";

import {

  ArrowUpRight,

  Code2,

  Database,

  Globe2,

  Layers3,

  MonitorSmartphone,

  Sparkles,

  Terminal,

  Workflow,

  Zap,

} from "lucide-react";



const ease = [0.22, 1, 0.36, 1] as const;



const whatsappUrl =

  "https://wa.me/5577981315730?text=" +

  encodeURIComponent(

    "Olá! Vim pelo site da Ágave Lab e gostaria de conversar sobre um projeto."

  );



const technologies = [

  { name: "React", symbol: "⚛", color: "#61DAFB" },

  { name: "Next.js", symbol: "N", color: "#FFFFFF" },

  { name: "TypeScript", symbol: "TS", color: "#60A5FA" },

  { name: "JavaScript", symbol: "JS", color: "#F7DF1E" },

  { name: "Node.js", symbol: "⬡", color: "#83CD29" },

  { name: "Tailwind CSS", symbol: "≈", color: "#38BDF8" },

  { name: "HTML5", symbol: "</>", color: "#F97316" },

  { name: "CSS3", symbol: "{ }", color: "#60A5FA" },

  { name: "Git", symbol: "⑂", color: "#F97373" },

  { name: "Express.js", symbol: "ex", color: "#C4CDD8" },

];



const services = [

  {

    icon: MonitorSmartphone,

    title: "Sites & Landing Pages",

    description: "Experiências pensadas para converter.",

  },

  {

    icon: Layers3,

    title: "Design & Interfaces",

    description: "Identidade, usabilidade e personalidade.",

  },

  {

    icon: Database,

    title: "Sistemas sob medida",

    description: "Tecnologia para desafios reais.",

  },

];



function GlassCard({

  children,

  className = "",

}: {

  children: React.ReactNode;

  className?: string;

}) {

  return (

    <div

      className={`relative overflow-hidden rounded-[20px] border border-white/[0.15] bg-[#172b3a]/45 shadow-[0_16px_48px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[24px] ${className}`}

    >

      <div

        aria-hidden="true"

        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/[0.07] via-transparent to-cyan-300/[0.025]"

      />

      <div className="relative z-10">{children}</div>

    </div>

  );

}



export default function About() {

  const sectionRef = useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotion();



  const mouseX = useMotionValue(0.5);

  const mouseY = useMotionValue(0.5);



  const smoothX = useSpring(mouseX, {

    stiffness: 65,

    damping: 26,

  });



  const smoothY = useSpring(mouseY, {

    stiffness: 65,

    damping: 26,

  });



  const rotateX = useTransform(smoothY, [0, 1], [1, -1]);

  const rotateY = useTransform(smoothX, [0, 1], [-1.5, 1.5]);



  const glowX = useTransform(smoothX, [0, 1], [0, 100]);

  const glowY = useTransform(smoothY, [0, 1], [0, 100]);



const cursorGlow = useMotionTemplate`
  radial-gradient(
    200px circle at ${glowX}% ${glowY}%,
    rgba(0,229,240,0.055),
    transparent 70%
  )
`;



  const { scrollYProgress } = useScroll({

    target: sectionRef,

    offset: ["start end", "end start"],

  });



  const backgroundY = useTransform(

    scrollYProgress,

    [0, 1],

    [-70, 70]

  );



  const reveal = (delay = 0) =>

    reducedMotion

      ? {}

      : {

          initial: { opacity: 0, y: 24 },

          whileInView: { opacity: 1, y: 0 },

          viewport: { once: true, amount: 0.12 },

          transition: { duration: 0.8, delay, ease },

        };



  function handlePointerMove(

    event: React.PointerEvent<HTMLDivElement>

  ) {

    if (reducedMotion || event.pointerType === "touch") return;



    const rect = event.currentTarget.getBoundingClientRect();



    mouseX.set(

      Math.max(

        0,

        Math.min(1, (event.clientX - rect.left) / rect.width)

      )

    );



    mouseY.set(

      Math.max(

        0,

        Math.min(1, (event.clientY - rect.top) / rect.height)

      )

    );

  }



  function resetPointer() {

    mouseX.set(0.5);

    mouseY.set(0.5);

  }



  return (

    <section

      id="sobre"

      ref={sectionRef}

      className="relative isolate w-full overflow-hidden bg-[#050d19] py-20 text-white sm:py-24 lg:py-28"

    >

      {/* Ambiente visual */}

      <div

        aria-hidden="true"

        className="pointer-events-none absolute inset-0 overflow-hidden"

      >

        <motion.div

          className="absolute -inset-24"

          style={{ y: reducedMotion ? 0 : backgroundY }}

        >

          <div

            className="absolute inset-0 opacity-[0.28]"

            style={{

              backgroundImage: `

                linear-gradient(rgba(0,229,240,0.12) 1px, transparent 1px),

                linear-gradient(90deg, rgba(0,229,240,0.12) 1px, transparent 1px)

              `,

              backgroundSize: "76px 76px",

              maskImage:

                "radial-gradient(ellipse at center, black 12%, transparent 80%)",

            }}

          />



          <div className="absolute left-[-12%] top-[10%] h-[650px] w-[650px] rounded-full bg-cyan-500/[0.12] blur-[125px]" />

          <div className="absolute right-[-12%] top-[25%] h-[700px] w-[700px] rounded-full bg-blue-500/[0.13] blur-[135px]" />

          <div className="absolute bottom-[-15%] left-[30%] h-[650px] w-[650px] rounded-full bg-teal-500/[0.09] blur-[140px]" />

        </motion.div>



        <motion.div

          className="absolute -left-[230px] top-[15%] h-[750px] w-[750px] rounded-full border border-cyan-300/[0.13]"

          animate={reducedMotion ? undefined : { rotate: 360 }}

          transition={{

            duration: 90,

            ease: "linear",

            repeat: Infinity,

          }}

        >

          <div className="absolute left-[14%] top-[14%] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(0,229,240,0.8)]" />

        </motion.div>



        <div className="absolute -right-[300px] top-[8%] h-[850px] w-[850px] rounded-full border border-blue-300/[0.11]" />

        <div className="absolute -right-[160px] top-[18%] h-[580px] w-[580px] rounded-full border border-cyan-300/[0.09]" />



        <svg

          className="absolute inset-0 h-full w-full opacity-40"

          viewBox="0 0 1440 1100"

          preserveAspectRatio="none"

          fill="none"

        >

          <path

            d="M0 260 H190 L270 340 H490"

            stroke="#00E5F0"

            strokeOpacity=".2"

          />

          <path

            d="M1440 720 H1250 L1170 640 H950"

            stroke="#00E5F0"

            strokeOpacity=".2"

          />

          <path

            d="M80 900 H300 L370 830"

            stroke="#00E5F0"

            strokeOpacity=".15"

          />

          <circle cx="490" cy="340" r="4" fill="#00E5F0" />

          <circle cx="950" cy="640" r="4" fill="#00E5F0" />

          <circle cx="370" cy="830" r="3" fill="#00E5F0" />

        </svg>



        {Array.from({ length: 80 }, (_, i) => (

          <motion.span

            key={i}

            className="absolute h-[3px] w-[3px] rounded-full bg-cyan-300/60 shadow-[0_0_12px_rgba(0,229,240,0.5)]"

            style={{

              left: `${7 + ((i * 37) % 88)}%`,

              top: `${8 + ((i * 29) % 85)}%`,

            }}

            animate={

  reducedMotion

    ? undefined

    : {

        x: [0, (i % 2 === 0 ? 12 : -12), 0],

        y: [0, -20 - (i % 4) * 7, 0],

        opacity: [0.1, 0.85, 0.1],

        scale: [0.8, 1.4, 0.8],

      }

}

transition={{

  duration: 4 + (i % 6) * 0.7,

  delay: (i % 12) * 0.35,

  repeat: Infinity,

  ease: "easeInOut",

}}

          />

        ))}

      </div>



      {/* Workspace ampliado */}

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">

        <motion.div

          {...reveal()}

          className="relative"

          style={{ perspective: "1800px" }}

          onPointerMove={handlePointerMove}

          onPointerLeave={resetPointer}

        >

          <div

            aria-hidden="true"

            className="pointer-events-none absolute -inset-6 rounded-[50px] bg-cyan-400/[0.07] blur-[75px]"

          />



          <motion.div

            className="relative"

            style={

              reducedMotion

                ? undefined

                : {

                    rotateX,

                    rotateY,

                    transformStyle: "preserve-3d",

                  }

            }

          >

            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.19] bg-[#122334]/65 shadow-[0_45px_130px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-[35px] sm:rounded-[36px]">

              <motion.div

                aria-hidden="true"

                className="pointer-events-none absolute inset-0 z-20"

                style={{ background: cursorGlow }}

              />



              <div

                aria-hidden="true"

                className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-br from-white/[0.065] via-transparent to-cyan-300/[0.025]"

              />



              <div

                aria-hidden="true"

                className="pointer-events-none absolute inset-x-[12%] top-0 z-30 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"

              />



              {/* Barra superior */}

              <div className="relative z-10 flex h-[58px] items-center justify-between border-b border-white/[0.11] px-5 sm:px-7 lg:px-9">

                <div className="flex items-center gap-4">

                  <div className="flex gap-[7px]">

                    <span className="h-[9px] w-[9px] rounded-full bg-[#ff6b6b]/80" />

                    <span className="h-[9px] w-[9px] rounded-full bg-[#f7c66b]/80" />

                    <span className="h-[9px] w-[9px] rounded-full bg-[#60d6a1]/80" />

                  </div>



                  <span className="hidden h-5 w-px bg-white/15 sm:block" />



                  <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">

                    <Terminal size={14} className="text-[#00e5f0]" />

                    agave-lab / sobre

                  </div>

                </div>



                <div className="flex items-center gap-2 text-[11px] text-slate-400">

                  <span className="h-2 w-2 rounded-full bg-[#00e5f0] shadow-[0_0_12px_rgba(0,229,240,0.7)]" />

                  Design & Code

                </div>

              </div>



              <div className="relative z-10 p-4 sm:p-6 lg:p-8 xl:p-10">

                {/* Título e foto */}
                <div className="mb-7 grid items-center gap-6 lg:mb-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
                  <motion.div {...reveal(0.08)} className="min-w-0">
                    <h2 className="max-w-[650px] text-[clamp(2rem,3vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.065em]">
                      A tecnologia nos move.
                      <span className="block text-[#00e5f0]">
                        O propósito nos define.
                      </span>
                    </h2>

                    <p className="mt-4 max-w-[570px] text-[14px] font-light leading-[1.8] text-slate-300 sm:text-[16px]">
                      Unimos desenvolvimento, design e estratégia para transformar
                      ideias em experiências digitais que realmente fazem a diferença.
                    </p>
                  </motion.div>

                  <motion.div {...reveal(0.16)} className="relative w-full min-w-0">
                    <div className="relative h-[270px] overflow-hidden rounded-[22px] border border-white/[0.15] bg-[#071523]/50 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:h-[300px] lg:h-[250px] xl:h-[280px]">
                      <Image
                        src="/perfilagave.png"
                        alt="Igor Spósito, cofundador da Ágave Lab"
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover object-center"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071523]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5">
                        <p className="text-[15px] font-semibold text-white">
                          Igor Spósito
                        </p>
                        <p className="mt-1 text-[12px] text-slate-300">
                          Cofundador da Ágave Lab
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Indicadores e serviços compactos */}

<div className="grid gap-3 xl:grid-cols-[0.72fr_1.28fr]">

  <div className="grid grid-cols-2 gap-2 xl:grid-cols-1">

    <motion.div {...reveal(0.22)}>

      <GlassCard className="px-3 py-2.5 sm:px-4 sm:py-3">

        <p className="text-[clamp(1.4rem,2vw,1.85rem)] font-semibold leading-tight tracking-[-0.07em]">

          2013

        </p>

        <p className="mt-1 text-[10px] leading-snug text-slate-400">

          Início da trajetória em tecnologia

        </p>

      </GlassCard>

    </motion.div>



    <motion.div {...reveal(0.26)}>

      <GlassCard className="px-3 py-2.5 sm:px-4 sm:py-3">

        <p className="text-[clamp(1.4rem,2vw,1.85rem)] font-semibold leading-tight tracking-[-0.07em]">

          4 anos

        </p>

        <p className="mt-1 text-[10px] leading-snug text-slate-400">

          Experiência em gestão de TI

        </p>

      </GlassCard>

    </motion.div>

  </div>



  <motion.div {...reveal(0.3)}>

    <GlassCard className="p-2.5 sm:p-3">

      <div className="flex flex-col gap-1.5">

        {services.map((service) => (

          <div

            key={service.title}

            className="group flex items-center gap-2.5 rounded-[10px] border border-white/[0.07] bg-[#071523]/35 px-3 py-2 transition-colors duration-300 hover:border-cyan-300/25 hover:bg-cyan-300/[0.06]"

          >

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-cyan-300/[0.09] text-[#00e5f0]">

              <service.icon size={16} />

            </div>



            <div className="min-w-0 flex-1">

              <p className="text-[11px] font-medium sm:text-[12px]">

                {service.title}

              </p>

              <p className="mt-0.5 text-[10px] leading-snug text-slate-400">

                {service.description}

              </p>

            </div>



            <ArrowUpRight

              size={13}

              className="shrink-0 text-slate-500 transition-colors group-hover:text-[#00e5f0]"

            />

          </div>

        ))}

      </div>

    </GlassCard>

  </motion.div>

</div>





                {/* Faixa de tecnologias */}

                <motion.div

                  {...reveal(0.2)}

                  className="mt-5 lg:mt-6"

                >

                  <GlassCard className="p-4 sm:p-5 lg:p-6">

                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <h3 className="text-[17px] font-medium tracking-[-0.035em] sm:text-[20px]">

                        Tecnologias que fazem parte do nosso universo.

                      </h3>



                      <div className="flex items-center gap-2 text-[#00e5f0]">

                        <Zap size={16} />

                        <span className="font-mono text-[11px]">

                          Design & Code

                        </span>

                      </div>

                    </div>



                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">

                      {technologies.map((tech, index) => (

                        <motion.div

                          key={tech.name}

                          className="group relative flex min-h-[100px] flex-col items-center justify-center gap-2 overflow-hidden rounded-[14px] border border-white/[0.11] bg-white/[0.035] px-2 py-4 text-center transition-colors duration-300 hover:border-cyan-300/30 hover:bg-white/[0.075]"

                          animate={

                            reducedMotion

                              ? undefined

                              : { y: [0, -4, 0] }

                          }

                          transition={{

                            duration: 3.5 + (index % 4) * 0.55,

                            delay: index * 0.18,

                            repeat: Infinity,

                            ease: "easeInOut",

                          }}

                          whileHover={

                            reducedMotion

                              ? undefined

                              : {

                                  scale: 1.07,

                                  y: -7,

                                  transition: { duration: 0.25 },

                                }

                          }

                        >

                          <div

                            aria-hidden="true"

                            className="pointer-events-none absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20"

                            style={{ backgroundColor: tech.color }}

                          />



                          <span

                            className="relative font-mono text-[25px] font-semibold leading-none tracking-[-0.06em]"

                            style={{ color: tech.color }}

                          >

                            {tech.symbol}

                          </span>



                          <span className="relative text-[10px] font-medium text-slate-300">

                            {tech.name}

                          </span>

                        </motion.div>

                      ))}

                    </div>

                  </GlassCard>

                </motion.div>



                {/* Processo compacto */}

                <motion.div

                  {...reveal(0.24)}

                  className="mt-5 lg:mt-6"

                >

                  <GlassCard className="p-4 sm:p-5">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-[#00e5f0]">

                          <Workflow size={20} />

                        </div>



                        <div>

                          <h3 className="text-[14px] font-medium">

                            Da ideia à experiência.

                          </h3>

                          <p className="mt-1 text-[11px] text-slate-400">

                            Estratégia, criação e tecnologia.

                          </p>

                        </div>

                      </div>



                      <div className="flex items-center gap-2 sm:gap-3">

                        {[

                          { icon: Sparkles, label: "Ideia" },

                          { icon: Code2, label: "Código" },

                          { icon: Globe2, label: "Web" },

                        ].map((item, index) => (

                          <div

                            key={item.label}

                            className="flex items-center gap-2 sm:gap-3"

                          >

                            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 py-2.5">

                              <item.icon

                                size={16}

                                className="text-[#00e5f0]"

                              />

                              <span className="text-[11px] text-slate-300">

                                {item.label}

                              </span>

                            </div>



                            {index < 2 && (

                              <ArrowUpRight

                                size={13}

                                className="shrink-0 rotate-45 text-cyan-300/50"

                              />

                            )}

                          </div>

                        ))}

                      </div>

                    </div>

                  </GlassCard>

                </motion.div>

              </div>



              {/* Rodapé */}

              <div className="relative z-10 flex flex-col gap-4 border-t border-white/[0.11] bg-white/[0.035] px-5 py-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between lg:px-10">

                <div>

                  <p className="text-[14px] font-medium sm:text-[15px]">

                    Vamos transformar sua próxima ideia em realidade?

                  </p>

                  <p className="mt-1 text-[12px] text-slate-400">

                    Sua marca merece uma experiência digital à altura.

                  </p>

                </div>



                <motion.a

                  href={whatsappUrl}

                  target="_blank"

                  rel="noopener noreferrer"

                  whileHover={

                    reducedMotion

                      ? undefined

                      : { y: -3, scale: 1.02 }

                  }

                  className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-full border border-cyan-300/35 bg-cyan-300/[0.1] px-6 text-[13px] font-medium text-[#00e5f0] transition-colors duration-300 hover:bg-cyan-300/[0.18] lg:self-auto"

                >

                  Iniciar um projeto

                  <ArrowUpRight

                    size={17}

                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"

                  />

                </motion.a>

              </div>

            </div>

          </motion.div>

        </motion.div>

      </div>

    </section>

  );

}
