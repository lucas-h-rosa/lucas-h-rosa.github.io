"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { CommandPalette, openPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#projects", label: "Projetos" },
  { href: "/#experience", label: "Trajetória" },
  { href: "/#skills", label: "Competências" },
  { href: "/#certificates", label: "Certificados" },
  { href: "/#contact", label: "Contato" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-surface-2 font-mono text-sm text-accent">
            {">_"}
          </span>
          <span className="hidden sm:inline">Lucas Hochmann</span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm text-muted transition hover:text-fg"
            aria-label="Abrir paleta de comandos"
          >
            <Search className="size-4" aria-hidden />
            <span className="hidden lg:inline">Buscar</span>
            <kbd className="hidden rounded border border-line px-1.5 font-mono text-[10px] lg:inline">
              Ctrl K
            </kbd>
          </button>
          <ThemeToggle />
        </div>
      </div>
      <nav
        aria-label="Navegação principal (celular)"
        className="flex gap-1 overflow-x-auto px-4 pb-2 md:hidden"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="shrink-0 rounded-lg px-3 py-1.5 text-sm text-muted transition hover:text-fg"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <CommandPalette />
    </header>
  );
}
