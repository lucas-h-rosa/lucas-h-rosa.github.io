"use client";

import { useEffect, useRef } from "react";

// Chuva de código ao fundo, no estilo dos terminais de ficção (eDEX-UI): colunas
// de caracteres que caem, se renovam e somem. Desenhada num único canvas fixo,
// com poucas colunas ativas e taxa limitada para não pesar.
const CELL = 18;
const FPS = 26;
const glyphs = "01{}[]()<>=;:+-*/&|!?#$%@abcdef0123456789".split("");
const words = ["const", "async", "await", "fetch", "0x1F", "=>", "git", "npm", "sudo", "ssh", "null", "true"];

type Column = { head: number; speed: number; length: number; chars: string[]; active: boolean };

const pick = () => glyphs[Math.floor(Math.random() * glyphs.length)];

function makeColumn(rows: number, initial: boolean): Column {
  const length = 12 + Math.floor(Math.random() * 20);
  const chars = Array.from({ length }, pick);
  // Algumas colunas carregam uma palavra de código em vez de caracteres soltos.
  if (Math.random() < 0.25) {
    const word = words[Math.floor(Math.random() * words.length)];
    [...word].forEach((letter, i) => {
      if (i < length) chars[i] = letter;
    });
  }
  return {
    head: initial ? Math.random() * rows : -Math.random() * rows * 0.8,
    speed: 0.16 + Math.random() * 0.45,
    length,
    chars,
    active: Math.random() < 0.6,
  };
}

export function CodeRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let columns: Column[] = [];
    let width = 0;
    let height = 0;
    let rows = 0;
    let color = "#2bb1dc";
    let frame = 0;
    let last = 0;
    let raf = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.font = `${CELL - 4}px ui-monospace, "Cascadia Mono", Consolas, monospace`;
      ctx.textBaseline = "top";
      rows = Math.ceil(height / CELL);
      columns = Array.from({ length: Math.ceil(width / CELL) }, () => makeColumn(rows, true));
    };

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      if (time - last < 1000 / FPS) return;
      last = time;

      // O acento muda com o tema; relê a variável de vez em quando.
      if (frame++ % 40 === 0) {
        color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || color;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;

      columns.forEach((column, x) => {
        if (!column.active) {
          if (Math.random() < 0.004) column.active = true;
          return;
        }
        column.head += column.speed;
        if (column.head - column.length > rows) {
          Object.assign(column, makeColumn(rows, false), { active: Math.random() < 0.9 });
          return;
        }
        for (let i = 0; i < column.length; i++) {
          const y = (column.head - i) * CELL;
          if (y < -CELL || y > height) continue;
          // As letras do rastro trocam sozinhas: o código "se alterna".
          if (Math.random() < 0.02) column.chars[i] = pick();
          ctx.globalAlpha = i === 0 ? 1 : Math.pow(1 - i / column.length, 1.3) * 0.85;
          ctx.fillText(column.chars[i], x * CELL, y);
        }
      });
      ctx.globalAlpha = 1;
    };

    resize();
    window.addEventListener("resize", resize);
    if (reduceMotion) {
      // Sem animação: um único quadro estático.
      columns.forEach((column) => (column.active = column.active && Math.random() < 0.6));
      draw(1000);
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="code-rain pointer-events-none fixed inset-0 -z-20 h-full w-full" />;
}
