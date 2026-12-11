"use client";

import { useMemo, useState } from "react";
import { Award, ExternalLink, Search } from "lucide-react";
import { certificates } from "@/data/profile";
import { SectionHeading } from "./section-heading";

const PAGE_SIZE = 9;
const categories = ["Todos", ...Array.from(new Set(certificates.map((item) => item.category))).sort()];

export function CertificatesSection() {
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return certificates
      .filter((item) => category === "Todos" || item.category === category)
      .filter((item) => !term || `${item.title} ${item.issuer}`.toLowerCase().includes(term))
      .sort((a, b) => Number(b.year) - Number(a.year));
  }, [category, query]);

  const shown = expanded ? filtered : filtered.slice(0, PAGE_SIZE);

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        id="certificates-title"
        eyebrow="Certificados"
        title="Formação e conquistas."
        description={`${certificates.length} documentos entre cursos, participações e reconhecimentos.`}
      />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setCategory(item);
                setExpanded(false);
              }}
              aria-pressed={category === item}
              className={`border px-3.5 py-1 font-mono text-xs uppercase tracking-wider transition ${
                category === item
                  ? "border-fg bg-brand/20 font-semibold text-fg shadow-[2px_2px_0_var(--hard)]"
                  : "border-line text-muted hover:text-fg"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="relative block sm:w-60">
          <span className="sr-only">Buscar certificados</span>
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setExpanded(false);
            }}
            placeholder="Buscar…"
            className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm outline-none placeholder:text-muted focus:border-accent"
          />
        </label>
      </div>

      <p className="sr-only" aria-live="polite">
        Exibindo {shown.length} de {filtered.length} documentos.
      </p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener"
              className="card card-hover group flex h-full flex-col p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <Award className="size-5 text-accent" aria-hidden />
                <ExternalLink
                  className="size-4 text-muted transition group-hover:text-accent"
                  aria-label="Abrir documento"
                />
              </div>
              <h3 className="mt-3 font-medium leading-snug">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.issuer}</p>
              <p className="mt-auto pt-4 font-mono text-[11px] uppercase tracking-widest text-muted">
                {item.kind} · {item.year}
                {item.hours ? ` · ${item.hours} h` : ""}
              </p>
            </a>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && <p className="py-10 text-center text-muted">Nenhum documento encontrado.</p>}

      {filtered.length > PAGE_SIZE && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="rounded-xl border border-line bg-surface px-5 py-2.5 text-sm font-medium transition hover:border-accent"
          >
            {expanded ? "Mostrar menos" : `Mostrar todos (${filtered.length})`}
          </button>
        </div>
      )}
    </section>
  );
}
