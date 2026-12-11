"use client";

import { Moon, Sun } from "lucide-react";

type Origin = { x: number; y: number };

function applyTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {
    // Navegação privada pode bloquear o armazenamento; o tema vale só na sessão.
  }
}

// Alterna o tema. Com `origin`, o novo tema "nasce" num círculo a partir desse
// ponto (View Transitions); sem suporte ou com movimento reduzido, troca direto.
export function toggleTheme(origin?: Origin) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduceMotion || !document.startViewTransition) {
    applyTheme();
    return;
  }

  const { x, y } = origin;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(applyTheme);
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }}
      aria-label="Alternar entre tema claro e escuro"
      className="relative flex h-8 w-14 shrink-0 items-center justify-between rounded-full border border-fg/60 bg-surface-2 px-2 text-muted transition hover:border-fg"
    >
      <Sun className="size-3.5" aria-hidden />
      <Moon className="size-3.5" aria-hidden />
      <span className="absolute left-0.5 top-0.5 grid size-6 place-items-center rounded-full border border-black bg-brand text-black shadow-[1px_1px_0_#000] transition-transform duration-300 dark:translate-x-6">
        <Sun className="size-3.5 dark:hidden" aria-hidden />
        <Moon className="hidden size-3.5 dark:block" aria-hidden />
      </span>
    </button>
  );
}
