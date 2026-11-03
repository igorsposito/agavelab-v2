
"use client";

import { useRef, useState, type PointerEvent } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Quote,
  Star,
  PenLine,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const GOOGLE_MAPS_URL =
  "https://maps.app.goo.gl/wuXUhoVPn8SDtBrN6";

const GOOGLE_REVIEW_URL =
  "https://g.page/r/CdSZAdnpXAvXEAI/review";

const reviews = [
  {
    id: 1,
    name: "Natália Coutinho",
    initials: "NC",
    rating: 5,
    date: "Outubro de 2026",
    text: "Trabalho impecável, empresa confiável, atendimento nota 10.",
    color: "#245B70",
  },
  {
    id: 2,
    name: "Tiago Ferraz",
    initials: "TF",
    rating: 5,
    date: "Setembro de 2026",
    text: "Excelente empresa! Trabalho de muita qualidade, atendimento profissional e sempre utilizando tecnologias rápidas e modernas. Recomendo muito para quem busca desenvolvimento de sites com eficiência e inovação!",
    color: "#385A77",
  },
  {
    id: 3,
    name: "Matheus Felipe",
    initials: "MF",
    rating: 5,
    date: "Setembro de 2026",
    text: "Performance impecável",
    color: "#51418C",
  },
  {
    id: 4,
    name: "Brenda Almeida Miranda",
    initials: "BA",
    rating: 5,
    date: "Setembro de 2026",
    text: "Empresa nota 1000 👏🏻👏🏻",
    color: "#77516D",
  },
];

function GoogleLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-label="Google"
      role="img"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.03 46.98 31.88 46.98 24.55z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.41 14.41 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.87.93 7.51 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`${rating} de 5 estrelas`}
    >
      {Array.from({ length: rating }).map((_, i) => (
        <Star
          key={i}
          size={19}
          fill="#FBBF24"
          stroke="#FBBF24"
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function ReviewText({
  text,
}: {
  text: string;
}) {
  const length = text.length;

  const sizeClass =
    length > 150
      ? "text-[clamp(1.05rem,1.65vw,1.55rem)] leading-[1.55]"
      : length > 85
        ? "text-[clamp(1.2rem,2vw,1.9rem)] leading-[1.48]"
        : "text-[clamp(1.4rem,2.6vw,2.7rem)] leading-[1.42]";

  return (
    <blockquote
      className={`mt-6 max-w-[800px] break-words font-medium tracking-[-0.045em] text-white ${sizeClass}`}
    >
      “{text}”
    </blockquote>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, {
    stiffness: 90,
    damping: 25,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 90,
    damping: 25,
  });

  const rotateX = useTransform(
    smoothY,
    [0, 1],
    [1.5, -1.5]
  );

  const rotateY = useTransform(
    smoothX,
    [0, 1],
    [-2, 2]
  );

  const glowX = useTransform(
    smoothX,
    [0, 1],
    ["0%", "100%"]
  );

  const glowY = useTransform(
    smoothY,
    [0, 1],
    ["0%", "100%"]
  );

  const glassReflection = useMotionTemplate`
    radial-gradient(
      650px circle at ${glowX} ${glowY},
      rgba(255,255,255,0.075),
      transparent 65%
    )
  `;

  const currentReview = reviews[active];

  const changeReview = (index: number) => {
    if (index === active) return;

    setDirection(index > active ? 1 : -1);
    setActive(index);
  };

  const nextReview = () => {
    setDirection(1);
    setActive((prev) => (prev + 1) % reviews.length);
  };

  const previousReview = () => {
    setDirection(-1);
    setActive(
      (prev) => (prev - 1 + reviews.length) % reviews.length
    );
  };

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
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
      id="depoimentos"
      className="relative isolate overflow-hidden bg-[#050e1b] py-24 text-white sm:py-28 lg:py-36"
    >
      {/* Iluminação ambiente */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-[250px] top-[15%] h-[650px] w-[650px] rounded-full bg-[#00e5f0]/[0.055] blur-[140px]" />

        <div className="absolute -right-[300px] bottom-[-250px] h-[850px] w-[850px] rounded-full bg-[#2465a8]/[0.12] blur-[160px]" />

        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,229,240,0.25) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage:
              "radial-gradient(ellipse at center, black 5%, transparent 75%)",
          }}
        />

        <div className="absolute left-1/2 top-[45%] h-[500px] w-[500px] -translate-x-1/2 rounded-full border border-white/[0.035] sm:h-[850px] sm:w-[850px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Cabeçalho */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 35 }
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
            ease,
          }}
          className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <h2 className="max-w-[850px] text-[clamp(2.5rem,5vw,5.3rem)] font-semibold leading-[1.08] tracking-[-0.075em]">
            A confiança de quem
            <span className="block text-[#00e5f0]">
              já conhece nosso trabalho.
            </span>
          </h2>

          <p className="max-w-[340px] text-[14px] font-light leading-[1.85] text-slate-400 sm:text-[16px]">
            Mais do que projetos, construímos relações.
            Conheça algumas experiências compartilhadas
            por quem confia na Ágave.
          </p>
        </motion.div>

        {/* Dashboard Liquid Glass */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 55,
                  scale: 0.97,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 1,
            ease,
          }}
          className="relative"
          style={{
            perspective: "1400px",
          }}
        >
          {/* Iluminação atrás do vidro */}
          <div className="pointer-events-none absolute -inset-6 rounded-[50px] bg-gradient-to-r from-cyan-400/[0.07] via-blue-400/[0.03] to-cyan-400/[0.07] blur-3xl" />

          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={
              reducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
            }
            className="relative overflow-hidden rounded-[26px] border border-white/[0.15] bg-white/[0.045] shadow-[0_35px_100px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-[36px] sm:rounded-[34px]"
          >
            {/* Reflexo dinâmico */}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-60"
                style={{
                  background: glassReflection,
                }}
              />
            )}

            {/* Reflexo da borda superior */}
            <div className="pointer-events-none absolute inset-x-[8%] top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/45 to-transparent" />

            {/* Header do painel */}
            <div className="relative z-10 flex flex-col gap-5 border-b border-white/[0.09] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
              <div className="flex items-center gap-4">
                <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border border-white/20 bg-white shadow-[0_8px_25px_rgba(0,0,0,0.15)]">
                  <GoogleLogo size={31} />
                </div>

                <div>
                  <h3 className="text-[16px] font-semibold tracking-[-0.03em] sm:text-[18px]">
                    Avaliações no Google
                  </h3>

                  <p className="mt-1 text-[12px] text-slate-400">
                    Experiências compartilhadas por nossos clientes
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Stars />

                <span className="border-l border-white/15 pl-3 text-[12px] text-slate-400">
                  5 estrelas
                </span>
              </div>
            </div>

            {/* Conteúdo principal */}
            <div className="relative z-10 grid lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[minmax(0,1fr)_350px]">
              {/* Depoimento em destaque */}
              <div className="relative flex h-[340px] min-h-0 flex-col overflow-hidden px-6 py-6 sm:h-[390px] sm:px-10 sm:py-8 lg:h-[520px] lg:px-12 lg:py-12">
                <Quote
                  aria-hidden="true"
                  size={125}
                  strokeWidth={0.6}
                  className="pointer-events-none absolute -right-4 top-6 text-[#00e5f0]/[0.075] sm:right-8"
                />

                {/* Área do depoimento */}
                <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
                  <div className="mb-4 flex shrink-0 items-center gap-3 sm:mb-6">
                    <span className="font-mono text-[12px] text-cyan-300/60">
                      {String(active + 1).padStart(2, "0")}
                    </span>

                    <div className="h-px w-9 bg-cyan-300/25" />

                    <span className="text-[12px] text-slate-400">
                      Depoimento de cliente
                    </span>
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden pr-2 [scrollbar-color:rgba(0,229,240,0.3)_transparent] [scrollbar-width:thin]">
                    <AnimatePresence
                      mode="wait"
                      custom={direction}
                      initial={false}
                    >
                      <motion.div
                        key={currentReview.id}
                        custom={direction}
                        initial={
                          reducedMotion
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                x: direction * 35,
                                filter: "blur(8px)",
                              }
                        }
                        animate={{
                          opacity: 1,
                          x: 0,
                          filter: "blur(0px)",
                        }}
                        exit={
                          reducedMotion
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                x: direction * -25,
                                filter: "blur(6px)",
                              }
                        }
                        transition={{
                          duration: reducedMotion
                            ? 0.15
                            : 0.5,
                          ease,
                        }}
                        className="pb-2"
                      >
                        <Stars
                          rating={currentReview.rating}
                        />

                        <ReviewText
                          text={currentReview.text}
                        />

                        <div className="mt-6 flex items-center gap-4 sm:mt-10">
                          <div
                            className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-white/15 text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                            style={{
                              background: `linear-gradient(135deg, ${currentReview.color}, #102538)`,
                            }}
                          >
                            {currentReview.initials}
                          </div>

                          <div>
                            <p className="text-[15px] font-semibold">
                              {currentReview.name}
                            </p>

                            <p className="mt-1 text-[12px] text-slate-400">
                              {currentReview.date} · Google
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Navegação fixa */}
                <div className="mt-4 flex shrink-0 items-center justify-between gap-4 border-t border-white/[0.07] pt-4 sm:mt-6 sm:pt-5">
                  <div className="flex items-center gap-2">
                    {reviews.map((review, index) => (
                      <button
                        key={review.id}
                        type="button"
                        onClick={() =>
                          changeReview(index)
                        }
                        aria-label={`Ver avaliação ${index + 1}`}
                        aria-current={
                          index === active
                            ? "true"
                            : undefined
                        }
                        className={`h-[5px] rounded-full transition-all duration-500 ${
                          index === active
                            ? "w-9 bg-[#00e5f0]"
                            : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={previousReview}
                      aria-label="Avaliação anterior"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-300/10"
                    >
                      <ArrowLeft size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={nextReview}
                      aria-label="Próxima avaliação"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all duration-300 hover:border-cyan-300/40 hover:bg-cyan-300/10"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Lista lateral */}
              <div className="hidden border-l border-white/[0.09] bg-white/[0.025] lg:flex lg:flex-col">
                <div className="border-b border-white/[0.09] px-7 py-6">
                  <p className="text-[13px] font-medium text-slate-300">
                    Comentários dos clientes
                  </p>

                  <p className="mt-1 text-[11px] text-slate-500">
                    Selecione para visualizar
                  </p>
                </div>

                <div className="flex flex-1 flex-col">
                  {reviews.map((review, index) => {
                    const selected = index === active;

                    return (
                      <button
                        key={review.id}
                        type="button"
                        onClick={() =>
                          changeReview(index)
                        }
                        className={`relative flex flex-1 flex-col justify-center border-b border-white/[0.07] px-7 py-5 text-left transition-all duration-300 last:border-b-0 ${
                          selected
                            ? "bg-cyan-300/[0.075]"
                            : "hover:bg-white/[0.045]"
                        }`}
                      >
                        {selected && (
                          <motion.div
                            layoutId="review-active-line"
                            className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#00e5f0] shadow-[0_0_15px_rgba(0,229,240,0.6)]"
                            transition={{
                              duration: 0.35,
                              ease,
                            }}
                          />
                        )}

                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`text-[13px] font-semibold ${
                              selected
                                ? "text-white"
                                : "text-slate-300"
                            }`}
                          >
                            {review.name}
                          </span>

                          <ArrowUpRight
                            size={15}
                            className={`shrink-0 transition-colors ${
                              selected
                                ? "text-[#00e5f0]"
                                : "text-slate-600"
                            }`}
                          />
                        </div>

                        <div className="mt-2 flex gap-1">
                          {Array.from({
                            length: review.rating,
                          }).map((_, i) => (
                            <Star
                              key={i}
                              size={11}
                              fill="#FBBF24"
                              stroke="#FBBF24"
                            />
                          ))}
                        </div>

                        <p className="mt-2 line-clamp-2 text-[11px] leading-[1.7] text-slate-400">
                          {review.text}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer do painel */}
            <div className="relative z-10 flex flex-col gap-5 border-t border-white/[0.09] bg-white/[0.025] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
              <div className="flex flex-col gap-1">
                <p className="text-[13px] font-medium text-slate-200">
                  Sua opinião também importa.
                </p>

                <p className="text-[12px] text-slate-400">
                  Compartilhe sua experiência com a Ágave Lab.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                {/* Ver no Google */}
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.055] px-5 text-[13px] font-medium !text-white transition-all duration-300 hover:border-cyan-300/35 hover:bg-white/[0.09]"
                >
                  Ver no Google

                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                {/* Faça sua avaliação */}
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#00e5f0] px-6 text-[13px] font-semibold !text-[#061321] shadow-[0_8px_30px_rgba(0,229,240,0.15)] transition-all duration-300 hover:bg-[#65f5fa] hover:!text-[#061321] hover:shadow-[0_10px_40px_rgba(0,229,240,0.25)]"
                >
                  <PenLine size={16} />

                  Faça sua avaliação

                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
