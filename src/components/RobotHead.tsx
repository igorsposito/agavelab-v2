
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const TRANSITION_SECONDS = 0.65;
const TRANSITION_MS = TRANSITION_SECONDS * 1000;

export default function RobotHead() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([null, null]);
  const activeRef = useRef<0 | 1>(0);
  const transitioningRef = useRef(false);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeVideo, setActiveVideo] = useState<0 | 1>(0);
  const [isHovered, setIsHovered] = useState(false);

  const reducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 90,
    damping: 25,
    mass: 0.8,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 90,
    damping: 25,
    mass: 0.8,
  });

  const rotateY = useTransform(smoothX, [-1, 1], [-9, 9]);
  const rotateX = useTransform(smoothY, [-1, 1], [7, -7]);

  const shineX = useTransform(smoothX, [-1, 1], [10, 90]);
  const shineY = useTransform(smoothY, [-1, 1], [10, 90]);

  const shineBackground = useTransform(
    [shineX, shineY],
    ([x, y]) =>
      `radial-gradient(ellipse at ${x}% ${y}%, rgba(255,255,255,0.19), transparent 48%)`
  );

  const clearTransitionTimer = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  const startCrossfade = useCallback(() => {
    if (transitioningRef.current) return;

    const currentIndex = activeRef.current;
    const nextIndex: 0 | 1 = currentIndex === 0 ? 1 : 0;

    const current = videoRefs.current[currentIndex];
    const next = videoRefs.current[nextIndex];

    if (!current || !next) return;

    transitioningRef.current = true;

    try {
      next.currentTime = 0;
    } catch {
      transitioningRef.current = false;
      return;
    }

    const completeTransition = () => {
      activeRef.current = nextIndex;
      setActiveVideo(nextIndex);

      clearTransitionTimer();

      transitionTimerRef.current = setTimeout(() => {
        current.pause();
        current.currentTime = 0;
        transitioningRef.current = false;
        transitionTimerRef.current = null;
      }, TRANSITION_MS);
    };

    next.play().then(completeTransition).catch(() => {
      transitioningRef.current = false;
    });
  }, [clearTransitionTimer]);

  const handleTimeUpdate = useCallback(
    (index: 0 | 1) => {
      if (index !== activeRef.current || transitioningRef.current) return;

      const video = videoRefs.current[index];

      if (!video || !Number.isFinite(video.duration)) return;

      const remaining = video.duration - video.currentTime;

      if (
        video.duration > TRANSITION_SECONDS * 2 &&
        remaining <= TRANSITION_SECONDS
      ) {
        startCrossfade();
      }
    },
    [startCrossfade]
  );

  // Performance: o vídeo (~3 MB) só começa a baixar depois que a página
  // terminou de carregar, para não competir com HTML, CSS, JS e fontes.
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const enable = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setVideoReady(true), {
          timeout: 2000,
        });
      } else {
        timeoutId = setTimeout(() => setVideoReady(true), 300);
      }
    };

    if (document.readyState === "complete") enable();
    else window.addEventListener("load", enable, { once: true });

    return () => {
      window.removeEventListener("load", enable);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!videoReady) return;

    const videos = videoRefs.current.slice();
    const first = videos[0];

    first?.play().catch(() => {
      // Reprodução automática pode ser bloqueada pelo navegador.
    });

    // Pausa o vídeo fora da tela para poupar CPU/bateria.
    const container = first?.parentElement;
    const observer = container
      ? new IntersectionObserver(([entry]) => {
          const active = videoRefs.current[activeRef.current];
          if (!active) return;
          if (entry.isIntersecting) active.play().catch(() => {});
          else active.pause();
        })
      : null;

    if (container) observer?.observe(container);

    return () => {
      observer?.disconnect();
      clearTransitionTimer();

      videos.forEach((video) => {
        video?.pause();
      });
    };
  }, [clearTransitionTimer, videoReady]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    mouseX.set(Math.max(-1, Math.min(1, x)));
    mouseY.set(Math.max(-1, Math.min(1, y)));
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-visible px-5 py-10 sm:px-8 lg:px-7">
      {/* Iluminação ambiente */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-[75%] w-[85%] rounded-full bg-cyan-400/15 blur-[100px]"
        animate={
          reducedMotion
            ? undefined
            : {
                opacity: isHovered ? 0.9 : 0.45,
                scale: isHovered ? 1.2 : 1,
              }
        }
        transition={{ duration: 0.65 }}
      />

      {/* Área de perspectiva */}
      <div
        className="relative mx-auto w-full max-w-[470px]"
        style={{ perspective: "1400px" }}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <motion.div
          className="relative w-full"
          style={
            reducedMotion
              ? { transformStyle: "preserve-3d" }
              : {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
          // Performance (LCP): o cartão do robô é o maior elemento da tela e
          // precisa estar visível já no HTML. A entrada é feita em CSS pelo
          // wrapper da Hero (.agave-rise), que não depende do JavaScript.
          initial={false}
          animate={{
            opacity: 1,
            y: 0,
            scale: isHovered ? 1.025 : 1,
          }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Volume traseiro do cubo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[9px] rounded-[32px] border border-cyan-200/15 bg-[#12283a]/70 shadow-[0_0_65px_rgba(0,240,255,0.09)]"
            style={{ transform: "translateZ(-30px)" }}
          />

          {/* Lateral esquerda */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[20px] left-0 top-[20px] w-[30px] origin-left rounded-l-[12px] border-l border-cyan-100/35 bg-gradient-to-r from-cyan-200/25 via-slate-300/10 to-transparent shadow-[inset_2px_0_12px_rgba(255,255,255,0.12)]"
            style={{
              transform: "rotateY(-90deg)",
              transformOrigin: "left center",
            }}
          />

          {/* Lateral direita */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[20px] right-0 top-[20px] w-[30px] origin-right rounded-r-[12px] border-r border-cyan-100/35 bg-gradient-to-l from-cyan-200/25 via-slate-300/10 to-transparent shadow-[inset_-2px_0_12px_rgba(255,255,255,0.12)]"
            style={{
              transform: "rotateY(90deg)",
              transformOrigin: "right center",
            }}
          />

          {/* Superfície superior */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[20px] top-0 h-[30px] origin-top rounded-t-[15px] border-t border-white/45 bg-gradient-to-b from-white/25 via-cyan-200/10 to-transparent"
            style={{
              transform: "rotateX(90deg)",
              transformOrigin: "top center",
            }}
          />

          {/* Base inferior */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[20px] bottom-0 h-[30px] origin-bottom rounded-b-[15px] border-b border-cyan-200/35 bg-gradient-to-t from-cyan-300/25 via-slate-200/10 to-transparent"
            style={{
              transform: "rotateX(-90deg)",
              transformOrigin: "bottom center",
            }}
          />

          {/* Corpo frontal do vidro */}
          <div
            className="relative rounded-[34px] border border-white/30 bg-gradient-to-br from-white/20 via-cyan-100/[0.055] to-white/[0.085] p-[10px] shadow-[0_40px_95px_rgba(0,0,0,0.45),0_0_50px_rgba(0,240,255,0.07),inset_0_1px_1px_rgba(255,255,255,0.35)] backdrop-blur-md sm:p-[12px]"
            style={{ transform: "translateZ(16px)" }}
          >
            {/* Reflexo na borda superior */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[12%] top-[1px] z-30 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />

            {/* Reflexo vertical esquerdo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[15%] left-[2px] top-[15%] z-30 w-px bg-gradient-to-b from-transparent via-cyan-100/50 to-transparent"
            />

            {/* Janela interna */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[25px] border border-white/10 bg-[#101d30]">
              {/* Capa (1º quadro do vídeo): imagem prioritária para o LCP.
                  O vídeo carrega depois e toca por cima dela. */}
              <Image
                src="/videohero-poster.webp"
                alt=""
                aria-hidden="true"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 470px, (min-width: 640px) 600px, 90vw"
                className="pointer-events-none object-cover"
              />
              {[0, 1].map((index) => (
                <video
                  key={index}
                  ref={(element) => {
                    videoRefs.current[index] = element;
                  }}
                  src={videoReady ? "/videohero.mp4" : undefined}
                  muted
                  playsInline
                  // Só o primeiro vídeo baixa antes; o segundo usa o cache
                  // quando o crossfade começa.
                  preload={index === 0 ? "auto" : "none"}
                  autoPlay={videoReady && index === 0}
                  aria-hidden="true"
                  onTimeUpdate={() =>
                    handleTimeUpdate(index as 0 | 1)
                  }
                  onEnded={() => {
                    if (
                      activeRef.current === index &&
                      !transitioningRef.current
                    ) {
                      startCrossfade();
                    }
                  }}
                  // 1px menor que a capa em cada borda: o vídeo nunca fica "maior" que a
                  // capa, então o Chrome mantém a capa como LCP (sem diferença visual).
                  className="pointer-events-none absolute left-px top-px h-[calc(100%-2px)] w-[calc(100%-2px)] object-cover"
                  style={{
                    opacity: activeVideo === index ? 1 : 0,
                    zIndex: activeVideo === index ? 2 : 1,
                    transition: `opacity ${TRANSITION_MS}ms ease-in-out`,
                  }}
                />
              ))}

              {/* Camada translúcida do vidro */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/[0.11] via-transparent to-cyan-300/[0.055]"
              />

              {/* Reflexo diagonal de superfície */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[60%] -top-[25%] z-10 h-[75%] w-[120%] rotate-[-28deg] bg-gradient-to-b from-white/[0.10] via-white/[0.025] to-transparent blur-[3px]"
              />

              {/* Reflexo dinâmico */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20"
                style={{ background: shineBackground }}
                animate={{ opacity: isHovered ? 1 : 0.3 }}
                transition={{ duration: 0.4 }}
              />

              {/* Vinheta para profundidade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 shadow-[inset_0_0_75px_rgba(3,9,20,0.30)]"
              />

              {/* Brilho na base */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-[10%] z-20 h-px w-[80%] bg-gradient-to-r from-transparent via-cyan-200 to-transparent"
                animate={{
                  opacity: isHovered ? 1 : 0.45,
                }}
                transition={{ duration: 0.4 }}
              />
            </div>

            {/* Reflexo externo do vidro */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[34px] border border-white/10 shadow-[inset_0_0_28px_rgba(255,255,255,0.055)]"
            />
          </div>

          {/* Arestas luminosas */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[2px] rounded-[36px] border border-cyan-200/15"
            style={{ transform: "translateZ(18px)" }}
            animate={{
              boxShadow: isHovered
                ? "0 0 32px rgba(0,240,255,0.17), inset 0 0 22px rgba(0,240,255,0.06)"
                : "0 0 16px rgba(0,240,255,0.035)",
            }}
            transition={{ duration: 0.5 }}
          />

          {/* Sombra projetada */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 left-[12%] right-[12%] -z-10 h-16 rounded-full bg-cyan-400/15 blur-3xl"
            animate={{
              opacity: isHovered ? 0.9 : 0.4,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>
    </div>
  );
}
