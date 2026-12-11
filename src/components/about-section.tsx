"use client";

import { useState } from "react";
import { ArrowUpRight, FileText, Folder } from "lucide-react";
import { certificates, education, languages, skills } from "@/data/profile";
import { site } from "@/data/site";
import { CountUp } from "./count-up";
import { Reveal } from "./reveal";

const technologies = new Set(Object.values(skills).flat()).size;


type FileId = "bio" | "formacao" | "localizacao";

const files: { id: FileId; name: string }[] = [
  { id: "bio", name: "bio.md" },
  { id: "formacao", name: "formacao.md" },
  { id: "localizacao", name: "localizacao.md" },
];

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-line px-4 py-2.5 text-sm last:border-b-0 sm:grid-cols-[9rem_1fr]">
      <dt className="text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function FileContent({ file }: { file: FileId }) {
  if (file === "bio") {
    return (
      <>
        <h3 className="text-3xl font-semibold tracking-tight">Olá, mundo.</h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">{site.summary}</p>
        <dl className="mt-5 max-w-xl border border-line">
          <Row label="Tipo de arquivo">Documento Markdown</Row>
          <Row label="Função">{site.role}</Row>
          <Row label="Status">
            <span className="font-semibold text-accent">● Aberto a vagas e colaborações</span>
          </Row>
        </dl>
      </>
    );
  }
  if (file === "formacao") {
    return (
      <>
        <h3 className="text-3xl font-semibold tracking-tight">Formação.</h3>
        <ul className="mt-4 max-w-xl space-y-3">
          {education.map((item) => (
            <li key={item.title} className="border-l-2 border-brand pl-4">
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-muted">
                {item.organization} · {item.period}
              </p>
            </li>
          ))}
        </ul>
      </>
    );
  }
  return (
    <>
      <h3 className="text-3xl font-semibold tracking-tight">Localização.</h3>
      <dl className="mt-4 max-w-xl border border-line">
        <Row label="Cidade">{site.location}</Row>
        <Row label="Fuso horário">UTC−3 (Brasília)</Row>
        <Row label="Idiomas">
          <ul className="space-y-0.5">
            {languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </Row>
      </dl>
    </>
  );
}

export function AboutSection({ projectCount }: { projectCount: number }) {
  const numbers = [
    { value: projectCount, label: "projetos" },
    { value: certificates.length, label: "certificados" },
    { value: technologies, label: "tecnologias" },
  ];
  const [file, setFile] = useState<FileId>("bio");
  const current = files.find((item) => item.id === file)!;
  // Caminho no formato USUÁRIO/REPOSITÓRIO/dist/<pasta>/<arquivo>, montado com os dados do site.
  const filePath = `${site.githubUser}/${site.repo}/dist/sobre/${current.name}`;

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 pt-20">
      <h2 id="about-title" className="sr-only">
        Sobre mim
      </h2>

      <div className="grid grid-cols-3 gap-3 md:grid-cols-4">
        {numbers.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.05}>
            <div className="corners border border-line bg-surface px-4 py-5 text-center">
              <p className="sr-only">
                {item.value} {item.label}
              </p>
              <p className="text-gradient text-3xl font-semibold tracking-tight" aria-hidden>
                <CountUp value={item.value} />
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted" aria-hidden>
                {item.label}
              </p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={0.15} className="col-span-3 md:col-span-1">
          <a
            href="#contact"
            className="corners group flex h-full items-center justify-between gap-3 border border-line bg-surface px-4 py-5 transition hover:bg-surface-2"
          >
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest">Vamos conversar?</span>
            <ArrowUpRight
              className="size-5 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              aria-hidden
            />
          </a>
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <div className="card overflow-hidden shadow-[5px_5px_0_var(--hard)]">
          <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden />
            <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden />
            <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden />
            <span className="ml-3 font-mono text-[11px] uppercase tracking-wider text-muted">
              {site.repo}.exe - {current.name}
            </span>
          </div>
          <div className="flex items-center gap-2 border-b border-line px-4 py-2 font-mono text-xs">
            <span className="text-muted">Caminho:</span>
            <span className="break-all rounded bg-fg px-2 py-0.5 text-bg">{filePath}</span>
          </div>

          <div className="grid md:grid-cols-[14rem_1fr]">
            <div className="border-b border-line p-4 md:border-b-0 md:border-r">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Diretórios</p>
              <ul className="mt-3 flex gap-2 overflow-x-auto md:flex-col" role="list">
                {files.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setFile(item.id)}
                      aria-pressed={file === item.id}
                      className={`flex w-full items-center gap-2 whitespace-nowrap border px-3 py-2 text-left text-sm transition ${
                        file === item.id
                          ? "border-brand bg-brand/15 font-medium"
                          : "border-transparent text-muted hover:border-line hover:text-fg"
                      }`}
                    >
                      {file === item.id ? (
                        <FileText className="size-4 text-accent" aria-hidden />
                      ) : (
                        <Folder className="size-4" aria-hidden />
                      )}
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-h-[19rem] p-5 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {"// "}arquivo ativo: {current.name}
              </p>
              <div className="mt-3">
                <FileContent file={file} />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
