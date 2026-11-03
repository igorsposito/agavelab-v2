
"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Globe2,
  Layers3,
  MousePointer2,
  Workflow,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    id: "01",
    title: "Landing Pages",
    description:
      "Experiências digitais criadas para transformar visitantes em oportunidades.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=85",
    icon: MousePointer2,
    className: "lg:col-span-7",
    imagePosition: "center",
    category: "Conversão e estratégia",
  },
  {
    id: "02",
    title: "Sites Institucionais",
    description:
      "Presença digital que transmite autoridade e valoriza a identidade da sua marca.",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1600&q=85",
    icon: Globe2,
    className: "lg:col-span-5",
    imagePosition: "center",
    category: "Presença e autoridade",
  },
  {
    id: "03",
    title: "Sistemas Sob Medida",
    description:
      "Soluções inteligentes que simplificam processos e acompanham a evolução do seu negócio.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85",
    icon: Workflow,
    className: "lg:col-span-5",
    imagePosition: "center",
    category: "Tecnologia e inovação",
  },
  {
    id: "04",
    title: "Design & Interfaces",
    description:
      "Design que combina estética, personalidade e experiências intuitivas.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1600&q=85",
    icon: Layers3,
    className: "lg:col-span-7",
    imagePosition: "center",
    category: "Criatividade e experiência",
  },
];

type Service = (typeof services)[number];

function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, {
    stiffness: 110,
    damping: 24,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 110,
    damping: 24,
  });

  const rotateX = useTransform(
    smoothY,
    [0, 1],
    [3, -3]
  );

  const rotateY = useTransform(
    smoothX,
    [0, 1],
    [-4, 4]
  );

  const imageX = useTransform(
    smoothX,
    [0, 1],
    [12, -12]
  );

  const imageY = useTransform(
    smoothY,
    [0, 1],
    [10, -10]
  );

  function handlePointerMove(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    if (
      reducedMotion ||
      event.pointerType === "touch" ||
      !cardRef.current
    ) {
      return;
    }

    const rect =
      cardRef.current.getBoundingClientRect();

    mouseX.set(
      Math.max(
        0,
        Math.min(
          1,
          (event.clientX - rect.left) / rect.width
        )
      )
    );

    mouseY.set(
      Math.max(
        0,
        Math.min(
          1,
          (event.clientY - rect.top) / rect.height
        )
      )
    );
  }

  function resetPointer() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  const whatsappUrl =
    "https://wa.me/5577981315730?text=" +
    encodeURIComponent(
      `Olá! Vim pelo site da Ágave Lab e gostaria de saber mais sobre ${service.title}.`
    );

  const Icon = service.icon;

  return (
    <motion.div
      className={`relative ${service.className}`}
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 65,
              scale: 0.96,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: 0.9,
        delay: index * 0.1,
        ease,
      }}
      style={{
        perspective: "1200px",
      }}
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        className="group relative h-[420px] overflow-hidden rounded-[26px] border border-white/[0.14] bg-[#102030] shadow-[0_25px_80px_rgba(0,0,0,0.22)] sm:h-[480px] lg:h-[510px]"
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
        {/* Imagem com parallax */}
        <motion.div
          className="absolute -inset-5 overflow-hidden"
          style={
            reducedMotion
              ? undefined
              : {
                  x: imageX,
                  y: imageY,
                }
          }
        >
          <img
            src={service.image}
            alt={`Imagem ilustrativa de ${service.title}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.09]"
            style={{
              objectPosition: service.imagePosition,
            }}
          />
        </motion.div>

        {/* Contraste cinematográfico */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030a13]/95 via-[#07111f]/35 to-[#07111f]/10" />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06101c]/25 to-transparent" />

        {/* Reflexo sutil */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent opacity-40 transition-opacity duration-700 group-hover:opacity-70" />

        {/* Contorno */}
        <div className="pointer-events-none absolute inset-[1px] rounded-[25px] border border-white/[0.04]" />

        {/* Conteúdo */}
        <div
        className="relative z-10 flex h-full flex-col justify-between p-6 [text-shadow:0_2px_12px_rgba(0,0,0,0.85)] sm:p-8 lg:p-9">
          <div className="flex items-start justify-between gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.09] text-white backdrop-blur-xl transition-colors duration-300 group-hover:border-cyan-300/35 group-hover:text-[#00e5f0]">
              <Icon size={23} strokeWidth={1.5} />
            </div>

            <span className="font-mono text-[13px] tracking-wide text-white/60">
              {service.id} / 04
            </span>
          </div>

          <div className="relative">
            <motion.div
              className="mb-5 h-px w-12 bg-[#00e5f0]/70"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.1,
                ease,
              }}
              style={{ transformOrigin: "left" }}
            />

            <p className="mb-3 text-[12px] font-medium tracking-wide text-cyan-200/80">
              {service.category}
            </p>

            <h3 className="max-w-[550px] text-[clamp(1.9rem,3vw,3.2rem)] font-semibold leading-[1.12] tracking-[-0.06em] text-white">
              {service.title}
            </h3>

            <p className="mt-4 max-w-[430px] text-[13px] font-light leading-[1.85] text-slate-200/85 sm:text-[14px]">
              {service.description}
            </p>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/[0.15] pt-5">
              <span className="text-[12px] text-white/60">
                Desenvolvido com propósito.
              </span>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Conversar sobre ${service.title}`}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-xl transition-all duration-300 hover:border-[#00e5f0] hover:bg-[#00e5f0] hover:text-[#07111f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Linha de destaque inferior */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-[#00e5f0]/70 shadow-[0_0_20px_rgba(0,229,240,0.5)] transition-all duration-700 group-hover:w-[75%]" />
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="servicos"
      className="relative isolate overflow-hidden bg-[#060e1b] py-24 text-white sm:py-28 lg:py-36"
    >
      {/* Fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-[300px] top-[15%] h-[650px] w-[650px] rounded-full bg-blue-500/[0.065] blur-[130px]" />

        <div className="absolute -right-[250px] bottom-[5%] h-[650px] w-[650px] rounded-full bg-cyan-500/[0.055] blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,229,240,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,240,0.12) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
            maskImage:
              "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Título */}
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
          viewport={{ once: true }}
          transition={{
            duration: 0.85,
            ease,
          }}
          className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <h2 className="max-w-[800px] text-[clamp(2.5rem,5vw,5.2rem)] font-semibold leading-[1.08] tracking-[-0.075em]">
            Criamos experiências.
            <span className="block text-[#00e5f0]">
              Não apenas sites.
            </span>
          </h2>

          <p className="max-w-[350px] text-[14px] font-light leading-[1.85] text-slate-400 sm:text-[16px]">
            Do primeiro conceito à última linha de código,
            criamos soluções digitais que fazem a diferença.
          </p>
        </motion.div>

        {/* Showcase */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>

        {/* Encerramento */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease,
          }}
          className="mt-14 flex flex-col gap-6 border-t border-white/[0.1] pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-20"
        >
          <div className="flex items-center gap-3">
            <Code2
              size={19}
              className="text-[#00e5f0]"
            />

            <p className="text-[13px] text-slate-400">
              Design, estratégia e tecnologia em sintonia.
            </p>
          </div>

          <a
            href={
              "https://wa.me/5577981315730?text=" +
              encodeURIComponent(
                "Olá! Vim pelo site da Ágave Lab e gostaria de conversar sobre um projeto."
              )
            }
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 self-start text-[14px] font-medium text-[#00e5f0] transition-colors hover:text-white sm:self-auto"
          >
            Vamos criar algo juntos?
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
