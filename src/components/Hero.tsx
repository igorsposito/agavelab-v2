
"use client";

import { useEffect } from "react";
import { Lexend } from "next/font/google";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import RobotHead from "@/components/RobotHead";
import TypingText from "@/components/TypingText";
import MatrixRain from "@/components/MatrixRain";

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const ease = [0.22, 1, 0.36, 1] as const;

const whatsappUrl =
  "https://wa.me/5577981315730?text=" +
  encodeURIComponent(
    "Olá! Vim pelo site da Ágave Lab e gostaria de conversar sobre um projeto."
  );

export default function Hero() {
  const reducedMotion = useReducedMotion();

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(45);

  const smoothX = useSpring(pointerX, {
    stiffness: 45,
    damping: 25,
  });

  const smoothY = useSpring(pointerY, {
    stiffness: 45,
    damping: 25,
  });

  const spotlight = useMotionTemplate`
    radial-gradient(
      650px circle at ${smoothX}% ${smoothY}%,
      rgba(0, 229, 240, 0.10),
      transparent 72%
    )
  `;

  const gridX = useTransform(smoothX, [0, 100], [12, -12]);
  const gridY = useTransform(smoothY, [0, 100], [8, -8]);

  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (event: MouseEvent) => {
      pointerX.set((event.clientX / window.innerWidth) * 100);
      pointerY.set((event.clientY / window.innerHeight) * 100);
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [pointerX, pointerY, reducedMotion]);

  const entrance = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 25 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.95,
            delay,
            ease,
          },
        };

  return (
    <section
      id="inicio"
      className={`${lexend.className} relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-[#050b18] text-white`}
    >
      {/* Ambiente e profundidade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-[18%] -top-[28%] h-[850px] w-[850px] rounded-full bg-[#083c59]/25 blur-[130px]" />

        <div className="absolute -bottom-[45%] -left-[22%] h-[800px] w-[800px] rounded-full bg-[#10265a]/20 blur-[150px]" />

        {/* Grade técnica */}
        <motion.div
          className="absolute inset-[-35px] opacity-[0.13]"
          style={{
            x: reducedMotion ? 0 : gridX,
            y: reducedMotion ? 0 : gridY,
            backgroundImage: `
              linear-gradient(
                rgba(109,183,206,0.11) 1px,
                transparent 1px
              ),
              linear-gradient(
                90deg,
                rgba(109,183,206,0.11) 1px,
                transparent 1px
              )
            `,
            backgroundSize: "76px 76px",
            maskImage:
              "radial-gradient(ellipse at 70% 55%, black, transparent 76%)",
          }}
        />

        {/* Chuva Matrix */}
        <div className="absolute inset-0 opacity-80">
          <MatrixRain />
        </div>

        {/* Vinheta para preservar a legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18]/75 via-[#050b18]/20 to-transparent" />

        {/* Luz que segue o cursor */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: spotlight,
            opacity: reducedMotion ? 0.4 : 1,
          }}
        />

        {/* Halo atrás do robô */}
        <motion.div
          className="absolute right-[4%] top-[20%] h-[540px] w-[540px] rounded-full bg-cyan-400/[0.035] blur-[95px]"
          animate={
            reducedMotion
              ? undefined
              : {
                  scale: [1, 1.14, 1],
                  opacity: [0.4, 0.8, 0.4],
                }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Conteúdo da Hero */}
      <div
        className="
          relative z-10 mx-auto w-full max-w-[1500px]
          px-6 pb-14 pt-[385px]
          sm:px-10 sm:pt-[440px]
          lg:grid lg:min-h-[100svh]
          lg:grid-cols-[1.12fr_0.88fr]
          lg:items-center lg:gap-10
          lg:px-16 lg:pb-20 lg:pt-28
          xl:px-24
        "
      >
        {/* Robô: fundo no mobile, coluna direita no desktop */}
        <motion.div
          {...entrance(0.25)}
          className="
            absolute inset-x-0 top-[76px] z-0
            mx-auto flex h-[490px] w-full
            max-w-[510px] items-center justify-center
            sm:top-[90px] sm:h-[560px] sm:max-w-[600px]
            lg:relative lg:inset-auto lg:top-auto
            lg:col-start-2 lg:row-start-1
            lg:h-[630px] lg:max-w-[650px]
          "
        >
          <RobotHead />
        </motion.div>

        {/* Degradê para integrar vídeo e texto no mobile */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-x-0 top-[300px] z-10 h-[600px]
            bg-gradient-to-b
            from-transparent
            via-[#050b18]/75
            via-[62%]
            to-[#050b18]
            lg:hidden
          "
        />

        {/* Conteúdo sobreposto ao robô */}
        <div
          className="
            relative z-20
            max-w-[680px]
            lg:col-start-1 lg:row-start-1
          "
        >
          <motion.h1
            {...entrance(0.1)}
            className="
              text-[clamp(2.05rem,8.1vw,3rem)]
              font-semibold leading-[1.17]
              tracking-[-0.06em]
              sm:text-[clamp(2.35rem,6vw,3.6rem)]
              lg:text-[clamp(2.35rem,3.65vw,4.15rem)]
              lg:leading-[1.2]
            "
          >
            <span className="block">
              Criamos experiências
            </span>

            <span className="block">
              digitais que
            </span>

            <TypingText />
          </motion.h1>

          <motion.p
            {...entrance(0.25)}
            className="
              mt-6 max-w-[480px]
              text-[14px] font-light
              leading-[1.85] text-slate-300
              sm:text-[16px]
              lg:mt-8 lg:text-slate-400
              lg:leading-[1.9]
            "
          >
            Transformamos ideias em experiências digitais
            extraordinárias. Sites, plataformas e soluções
            desenvolvidas para destacar sua marca e impulsionar
            seus resultados.
          </motion.p>

          <motion.div
            {...entrance(0.4)}
            className="
              mt-8 flex flex-wrap items-center gap-4
              lg:mt-9
            "
          >
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -4, scale: 1.025 }
              }
              whileTap={
                reducedMotion
                  ? undefined
                  : { scale: 0.98 }
              }
              className="
                group relative inline-flex min-h-13
                items-center justify-center gap-3
                overflow-hidden rounded-full
                bg-[#00e5f0] px-7
                text-[14px] font-medium
                text-[#04111d]
                shadow-[0_12px_45px_rgba(0,229,240,0.10)]
                transition-shadow duration-300
                hover:shadow-[0_15px_55px_rgba(0,229,240,0.25)]
              "
              style={{ color: "#050B14" }}
            >
              <span className="relative z-10">
                Iniciar um projeto
              </span>

              <ArrowUpRight
                size={17}
                className="
                  relative z-10
                  transition-transform duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />

              <span
                className="
                  pointer-events-none absolute inset-0
                  -translate-x-full skew-x-[-20deg]
                  bg-gradient-to-r
                  from-transparent via-white/30 to-transparent
                  transition-transform duration-700
                  group-hover:translate-x-full
                "
              />
            </motion.a>

            <motion.a
              href="#projetos"
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -3 }
              }
              className="
                inline-flex min-h-13 items-center
                justify-center rounded-full
                border border-white/[0.15]
                bg-white/[0.015] px-7
                text-[14px] font-medium
                text-white/85 backdrop-blur-md
                transition-colors duration-300
                hover:border-cyan-300/35
                hover:bg-white/[0.055]
                hover:text-white
              "
            >
              Conhecer projetos
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Scroll */}
      <motion.a
        href="#sobre"
        aria-label="Rolar para conhecer a Ágave Lab"
        className="
          absolute bottom-8 left-1/2 z-20
          hidden -translate-x-1/2
          items-center gap-3 text-xs
          text-slate-500 transition-colors
          hover:text-cyan-300 lg:flex
        "
        animate={
          reducedMotion
            ? undefined
            : { y: [0, 7, 0] }
        }
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        Explore
        <ArrowDown size={15} />
      </motion.a>
    </section>
  );
}
