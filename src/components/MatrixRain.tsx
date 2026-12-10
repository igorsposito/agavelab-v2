
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type Stream = {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
  size: number;
  chars: string[];
};

const SYMBOLS = "01{}[]<>/;:=+*#@$";

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context || reducedMotion) return;

    let animationId = 0;
    let frame = 0;
    let width = 0;
    let height = 0;
    let streams: Stream[] = [];
    let visible = true;

    const randomChar = () =>
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

    const createStreams = () => {
      // Mais colunas distribuídas por toda a Hero
      // Telas pequenas (celular) recebem menos colunas: menos trabalho por frame.
      const count =
        width < 768
          ? Math.max(30, Math.floor(width / 13))
          : Math.min(160, Math.max(65, Math.floor(width / 12)));

      streams = Array.from({ length: count }, () => {
        const length = 9 + Math.floor(Math.random() * 18);

        return {
          x: Math.random() * width,
          y: Math.random() * height - height * 0.4,
          speed: 0.5 + Math.random() * 1.5,
          length,
          opacity: 0.13 + Math.random() * 0.22,
          size: 10 + Math.floor(Math.random() * 3) * 2,
          chars: Array.from({ length }, randomChar),
        };
      }).sort((a, b) => a.size - b.size);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStreams();
    };

    // Limita a ~30 fps: a chuva é decorativa e não precisa de 60 fps.
    const FRAME_INTERVAL = 1000 / 30;
    let lastTime = 0;

    const draw = (time = 0) => {
      animationId = 0;

      if (!visible || document.hidden) return;

      if (time - lastTime < FRAME_INTERVAL) {
        animationId = requestAnimationFrame(draw);
        return;
      }
      lastTime = time;

      frame++;

      context.clearRect(0, 0, width, height);
      context.textAlign = "center";
      context.textBaseline = "middle";

      let currentFont = "";

      streams.forEach((stream) => {
        const font = `${stream.size}px monospace`;
        if (font !== currentFont) {
          context.font = font;
          currentFont = font;
        }

        for (let i = 0; i < stream.length; i++) {
          const y = stream.y - i * stream.size * 1.35;

          if (y < -20 || y > height + 20) continue;

          const fade = 1 - i / stream.length;
          const alpha = stream.opacity * fade;

          context.fillStyle =
            i === 0
              ? `rgba(160, 255, 255, ${Math.min(alpha * 1.7, 1)})`
              : `rgba(0, 229, 240, ${alpha})`;

          context.fillText(stream.chars[i], stream.x, y);
        }

        stream.y += stream.speed * 2;

        if (frame % 5 === 0 && Math.random() > 0.45) {
          const index = Math.floor(Math.random() * stream.length);
          stream.chars[index] = randomChar();
        }

        if (
          stream.y - stream.length * stream.size * 1.35 >
          height
        ) {
          stream.y = -Math.random() * height * 0.35;
          stream.x = Math.random() * width;
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible && !animationId) {
          animationId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0 }
    );

    const onVisibilityChange = () => {
      if (!document.hidden && visible && !animationId) {
        animationId = requestAnimationFrame(draw);
      }
    };

    const resizeObserver = new ResizeObserver(resize);

    // Começa só quando o navegador estiver ocioso, para não atrasar o carregamento.
    const start = () => {
      resize();
      resizeObserver.observe(canvas);
      observer.observe(canvas);
    };

    const idleId =
      "requestIdleCallback" in window
        ? window.requestIdleCallback(start, { timeout: 1500 })
        : undefined;
    const timeoutId = idleId === undefined ? setTimeout(start, 200) : undefined;

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(animationId);

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
