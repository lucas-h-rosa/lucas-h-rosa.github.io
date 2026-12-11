"use client";

import { useEffect, useState } from "react";

// Frases de rodapé no tom de "feito com Next.js e muito café". A primeira é a
// que o servidor renderiza; as outras entram em rotação só no navegador, para
// não gerar diferença entre o HTML estático e a hidratação.
const quips = [
  "Feito com Next.js e muito café.",
  "Cada hexágono no lugar certo, como numa colmeia.",
  "Compilado sem warnings (quase).",
  "Nenhum robô foi ferido na criação deste site.",
  "git commit -m \"agora vai\"",
  "Testado em produção, aprovado no café.",
];

export function FooterQuip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % quips.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span key={index} className="inline-block animate-[fade-in_0.5s_ease]">
      {quips[index]}
    </span>
  );
}
