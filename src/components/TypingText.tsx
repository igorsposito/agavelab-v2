
"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const TYPING_SPEED = 75;
const DELETING_SPEED = 38;
const PAUSE_DURATION = 1900;

export default function TypingText({ phrases }: { phrases: string[] }) {
  const reducedMotion = useReducedMotion();

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const phrase = phrases[phraseIndex];

    let delay = deleting ? DELETING_SPEED : TYPING_SPEED;

    if (!deleting && characterCount === phrase.length) {
      delay = PAUSE_DURATION;
    }

    const timeout = window.setTimeout(() => {
      if (!deleting && characterCount === phrase.length) {
        setDeleting(true);
        return;
      }

      if (deleting && characterCount === 0) {
        setDeleting(false);
        setPhraseIndex(
          (current) => (current + 1) % phrases.length
        );
        return;
      }

      setCharacterCount((current) =>
        deleting ? current - 1 : current + 1
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [
    characterCount,
    deleting,
    phraseIndex,
    phrases,
    reducedMotion,
  ]);

  const currentPhrase = reducedMotion
    ? phrases[0]
    : phrases[phraseIndex];

  const displayedText = reducedMotion
    ? currentPhrase
    : currentPhrase.slice(0, characterCount);

  return (
    <span
      className={`font-agave-code relative block h-[1.45em] w-full overflow-hidden text-[clamp(1.45rem,2.55vw,2.75rem)] font-normal leading-[1.45] tracking-[-0.065em] text-[#00e5f0]`}
    >
      {/* Texto completo no HTML (SEO e leitores de tela); a animação é só visual. */}
      <span className="sr-only">{phrases[0]}</span>
      <span className="whitespace-nowrap" aria-hidden="true">
        {displayedText}
        {!reducedMotion && (
          <span className="ml-[3px] inline-block h-[0.8em] w-[2px] translate-y-[0.08em] animate-pulse bg-[#00e5f0] align-baseline" />
        )}
      </span>
    </span>
  );
}
