
"use client";

import { useRef, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "motion/react";
import { ArrowUpRight, ArrowRight, MoveUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const WHATSAPP_URL =
  "https://wa.me/5577981315730?text=" +
  encodeURIComponent(
    "Olá! Vim pelo site da Ágave Lab e gostaria de conversar sobre o desenvolvimento de um projeto."
  );

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, {
    stiffness: 60,
    damping: 25,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 60,
    damping: 25,
  });

  const lightX = useTransform(
    smoothX,
    [0, 1],
    ["15%", "85%"]
  );

  const lightY = useTransform(
    smoothY,
    [0, 1],
    ["20%", "80%"]
  );

  const spotlight = useMotionTemplate`
    radial-gradient(
      650px circle at ${lightX} ${lightY},
      rgba(0,229,240,0.105),
      transparent 70%
    )
  `;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const logoY = useTransform(
    scrollYProgress,
    [0, 1],
    [90, -90]
  );

  const glowScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.85, 1.15, 0.9]
  );

  const handlePointerMove = (
    event: PointerEvent<HTMLElement>
  ) => {
    if (reducedMotion || event.pointerType === "touch") {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    mouseX.set(
      (event.clientX - rect.left) / rect.width
    );

    mouseY.set(
      (event.clientY - rect.top) / rect.height
    );
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      ref={sectionRef}
      id="contato"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate flex min-h-[690px] items-center overflow-hidden bg-[#06111f] py-28 text-white sm:min-h-[760px] lg:min-h-[850px] lg:py-36"
    >
      {/* Iluminação ambiente */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          className="absolute inset-0"
          style={
            reducedMotion
              ? {
                  background:
                    "radial-gradient(650px circle at 50% 50%, rgba(0,229,240,0.08), transparent 70%)",
                }
              : { background: spotlight }
          }
        />

        <motion.div
          className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00e5f0]/[0.045] blur-[130px] sm:h-[850px] sm:w-[850px]"
          style={
            reducedMotion
              ? undefined
              : { scale: glowScale }
          }
        />

        {/* Marca-d'água da Ágave */}
        <motion.div
          className="absolute -right-[190px] top-1/2 hidden h-[750px] w-[750px] -translate-y-1/2 select-none lg:block xl:-right-[230px] xl:h-[950px] xl:w-[950px]"
          style={
            reducedMotion
              ? undefined
              : { y: logoY }
          }
        >
          <img
            src="/logo-agave.png"
            alt=""
            className="h-full w-full object-contain opacity-[0.055] grayscale"
            draggable={false}
          />
        </motion.div>

        {/* Linhas de profundidade */}
        <div className="absolute -left-[300px] top-1/2 h-[900px] w-[900px] -translate-y-1/2 rounded-full border border-cyan-300/[0.055]" />

        <div className="absolute -left-[160px] top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full border border-cyan-300/[0.045]" />

        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,229,240,0.35) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
            maskImage:
              "linear-gradient(to right, black, transparent 75%)",
          }}
        />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="max-w-[1150px]">
          <motion.h2
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 65 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 1,
              ease,
            }}
            className="text-[clamp(3rem,7.4vw,8.5rem)] font-semibold leading-[1.03] tracking-[-0.085em]"
          >
            Sua próxima
            <span className="block">
              grande ideia
            </span>
            <span className="block text-[#00e5f0]">
              merece sair
            </span>
            <span className="block">
              do papel.
            </span>
          </motion.h2>

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 30 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.85,
              delay: 0.15,
              ease,
            }}
            className="mt-10 flex flex-col gap-9 sm:mt-12 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-[510px]">
              <p className="text-[15px] font-light leading-[1.9] text-slate-300 sm:text-[17px]">
                Tem uma ideia, um desafio ou um projeto
                esperando para acontecer? A gente
                transforma isso em uma experiência
                digital que faz a diferença.
              </p>

              <p className="mt-5 text-[13px] leading-[1.8] text-slate-500">
                Conte com a Ágave Lab para dar o
                próximo passo.
              </p>
            </div>

            {/* Botões */}
            <div className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex min-h-[60px] items-center justify-center gap-5 overflow-hidden rounded-full bg-[#00e5f0] px-8 text-[14px] font-semibold !text-[#061321] shadow-[0_12px_45px_rgba(0,229,240,0.18)] transition-all duration-300 hover:bg-[#67f5fa] hover:!text-[#061321] hover:shadow-[0_15px_55px_rgba(0,229,240,0.3)]"
              >
                <span className="relative z-10">
                  Vamos conversar
                </span>

                <ArrowUpRight
                  size={20}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="https://www.instagram.com/agavelab.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[60px] items-center justify-center gap-3 rounded-full border border-white/[0.16] bg-white/[0.045] px-7 text-[14px] font-medium !text-white backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/35 hover:bg-white/[0.085]"
              >
                Nosso Instagram

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Detalhe inferior */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.25,
            ease,
          }}
          className="mt-20 flex items-center gap-4 border-t border-white/[0.1] pt-6 sm:mt-24"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/[0.055] text-[#00e5f0]">
            <MoveUpRight size={17} />
          </div>

          <p className="text-[12px] tracking-[0.01em] text-slate-400 sm:text-[13px]">
            Grandes projetos começam com uma conversa.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
