"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Award, Briefcase, FolderGit2, Mail, Menu, Cpu, Search, X, type LucideIcon } from "lucide-react";
import { site } from "@/data/site";
import { CommandPalette, openPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";

const links: { id: string; href: string; label: string; icon: LucideIcon }[] = [
  { id: "experience", href: "/#experience", label: "Trajetória", icon: Briefcase },
  { id: "skills", href: "/#skills", label: "Competências", icon: Cpu },
  { id: "certificates", href: "/#certificates", label: "Certificados", icon: Award },
  { id: "projects", href: "/#projects", label: "Projetos", icon: FolderGit2 },
  { id: "contact", href: "/#contact", label: "Contato", icon: Mail },
];

// Destaca o link da seção que cruza uma linha de leitura a 35% da altura da
// tela. Calcula pela posição de rolagem (e não por eventos de interseção) para
// acertar também ao carregar, voltar de outra página ou rolar rápido; no topo,
// antes da primeira seção, nenhum link fica ativo.
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const link of links) {
        const element = document.getElementById(link.id);
        if (element && element.getBoundingClientRect().top <= line) current = link.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    // Restaurar a rolagem ao voltar pode acontecer depois da montagem.
    const late = window.setTimeout(update, 300);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(late);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, []);

  return active;
}

export function Header({ projects }: { projects: { slug: string; name: string }[] }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="group relative flex items-center gap-2 font-semibold tracking-tight" aria-label={`${site.name} — início`}>
          <span className="hex-clip grid size-9 place-items-center bg-surface-2 font-mono text-xs text-accent">
            {">_"}
          </span>
          <span className="hidden font-mono text-sm sm:inline">
            <span className="text-muted">@</span>
            {site.githubUser}
          </span>
          <span
            role="tooltip"
            className="pointer-events-none absolute left-0 top-full z-10 mt-2 hidden whitespace-nowrap border border-fg bg-surface px-3 py-2 font-mono text-[11px] font-normal tracking-normal opacity-0 shadow-[3px_3px_0_var(--hard)] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
          >
            <span className="block font-semibold">{site.name}</span>
            <span className="block text-muted">{site.role}</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active === link.id ? "location" : undefined}
              className={`flex items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                active === link.id ? "corners text-fg" : "text-muted hover:text-fg"
              }`}
            >
              <link.icon className="hidden size-3.5 xl:block" aria-hidden />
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
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-celular"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-9 place-items-center rounded-lg border border-line text-muted transition hover:text-fg md:hidden"
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-celular"
          aria-label="Navegação principal (celular)"
          className="border-t border-line bg-bg/95 px-5 py-3 md:hidden"
        >
          <ul className="grid gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-base transition ${
                    active === link.id ? "bg-surface-2 text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <CommandPalette projects={projects} />
    </header>
  );
}
