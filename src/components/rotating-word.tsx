"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type RotatingWordProps = {
  words: readonly string[];
  interval?: number;
};

// Troca a palavra em destaque do título. Todas as palavras ficam empilhadas
// (invisíveis) para o título não "pular" quando o tamanho muda.
export function RotatingWord({ words, interval = 2600 }: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % words.length), interval);
    return () => clearInterval(timer);
  }, [interval, reduceMotion, words.length]);

  return (
    <span className="inline-grid align-bottom">
      {words.map((word) => (
        <span key={word} className="invisible col-start-1 row-start-1" aria-hidden>
          {word}
        </span>
      ))}
      <span className="col-start-1 row-start-1 -mb-[0.15em] overflow-hidden pb-[0.15em]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={words[index]}
            className="text-gradient inline-block"
            initial={{ y: "70%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-70%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
