"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

// Faixa de "telemetria" no topo do herói, no clima de painel de terminal. Só
// mostra dados verdadeiros: a hora local de Chapecó e o local.
function formatTime() {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "America/Sao_Paulo",
  }).format(new Date());
}

export function StatusStrip() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () => setTime(formatTime());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="relative border-b border-line bg-surface/60 font-mono text-[10px] uppercase tracking-[0.18em] text-muted backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2">
        <span className="flex items-center gap-2 text-fg">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
          Sistema online
        </span>
        <span className="hidden sm:inline">Local // {site.location}</span>
        <span>
          Hora // <time>{time}</time> UTC−3
        </span>
      </div>
    </div>
  );
}
