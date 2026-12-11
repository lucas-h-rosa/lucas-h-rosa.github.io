"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { CornerDownLeft, FileText, FolderGit2, Hash, Mail, Moon, Search } from "lucide-react";
import { githubUrl, site, withBase } from "@/data/site";
import { toggleTheme } from "./theme-toggle";

type Action = {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
};

export const OPEN_PALETTE_EVENT = "palette:open";

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}

export function CommandPalette({ projects }: { projects: { slug: string; name: string }[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Abrir sempre começa com a busca limpa; o foco vai para o campo em seguida.
    const show = () => {
      setQuery("");
      setActive(0);
      setOpen(true);
      requestAnimationFrame(() => inputRef.current?.focus());
    };
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        show();
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, show);
    };
  }, []);

  // Com a paleta aberta, a página atrás não deve rolar.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // A navegação por setas precisa manter o item ativo visível na lista.
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>("[aria-selected='true']")
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const actions = useMemo<Action[]>(() => {
    const go = (hash: string) => () => router.push(`/#${hash}`);
    const sections: Action[] = [
      ["experience", "Trajetória"],
      ["skills", "Competências"],
      ["certificates", "Certificados"],
      ["projects", "Projetos"],
      ["contact", "Contato"],
    ].map(([id, label]) => ({
      id: `go-${id}`,
      label,
      hint: "Ir para a seção",
      icon: <Hash className="size-4" aria-hidden />,
      run: go(id),
    }));

    const projectActions: Action[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.name,
      hint: "Abrir projeto",
      icon: <FolderGit2 className="size-4" aria-hidden />,
      run: () => router.push(`/projects/${project.slug}/`),
    }));

    const utilities: Action[] = [
      {
        id: "theme",
        label: "Alternar tema",
        hint: "Claro / escuro",
        icon: <Moon className="size-4" aria-hidden />,
        run: toggleTheme,
      },
      {
        id: "email",
        label: "Copiar e-mail",
        hint: site.email,
        icon: <Mail className="size-4" aria-hidden />,
        run: () => void navigator.clipboard?.writeText(site.email),
      },
      {
        id: "resume",
        label: "Abrir currículo",
        hint: "PDF",
        icon: <FileText className="size-4" aria-hidden />,
        run: () => window.open(withBase(site.resume), "_blank", "noopener"),
      },
      {
        id: "github",
        label: "Abrir GitHub",
        hint: githubUrl,
        icon: <FolderGit2 className="size-4" aria-hidden />,
        run: () => window.open(githubUrl, "_blank", "noopener"),
      },
    ];

    return [...sections, ...projectActions, ...utilities];
  }, [router, projects]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return actions;
    return actions.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(term));
  }, [actions, query]);

  if (!open) return null;

  const choose = (item?: Action) => {
    if (!item) return;
    setOpen(false);
    item.run();
  };

  // Portal no body: dentro do <header> (backdrop-filter) o `fixed` vira relativo ao
  // cabeçalho, e o fundo escuro não cobriria a página nem receberia o clique fora.
  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
      onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Paleta de comandos"
        className="card w-full max-w-xl overflow-hidden shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 transition-colors focus-within:border-[var(--accent)]">
          <Search className="size-4 text-muted" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActive((value) => Math.min(value + 1, results.length - 1));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActive((value) => Math.max(value - 1, 0));
              } else if (event.key === "Enter") {
                choose(results[active]);
              }
            }}
            placeholder="Buscar projetos, seções e ações…"
            aria-label="Buscar comandos"
            className="palette-input h-12 flex-1 bg-transparent text-sm placeholder:text-muted"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ESC
          </kbd>
        </div>
        <ul ref={listRef} className="max-h-80 overflow-y-auto overscroll-contain p-2" role="listbox">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted">Nada encontrado.</li>
          )}
          {results.map((item, index) => (
            <li key={item.id} role="option" aria-selected={index === active}>
              <button
                type="button"
                onClick={() => choose(item)}
                onMouseEnter={() => setActive(index)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                  index === active ? "bg-surface-2 text-fg" : "text-muted"
                }`}
              >
                {item.icon}
                <span className="flex-1 truncate">{item.label}</span>
                <span className="hidden truncate text-xs opacity-70 sm:inline">{item.hint}</span>
                {index === active && <CornerDownLeft className="size-3.5" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
