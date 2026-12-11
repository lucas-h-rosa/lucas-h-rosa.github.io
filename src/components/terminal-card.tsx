"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects } from "@/data/projects";
import { skills } from "@/data/profile";
import { githubUrl, site, withBase } from "@/data/site";
import { toggleTheme } from "./theme-toggle";

type Entry = { command: string; lines: string[] };

const initial: Entry[] = [
  { command: "whoami", lines: [`${site.name}`, `${site.role} · ${site.location}`] },
  { command: "echo $MOTTO", lines: ["conectar sistemas e pessoas, uma colmeia de cada vez"] },
];

const sections: Record<string, string> = {
  projetos: "projects",
  trajetoria: "experience",
  competencias: "skills",
  certificados: "certificates",
  contato: "contact",
};

export function TerminalCard() {
  const router = useRouter();
  const [history, setHistory] = useState<Entry[]>(initial);
  const [value, setValue] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;

    let lines: string[];
    if (command === "clear" || command === "limpar") {
      setHistory([]);
      return;
    }
    if (command === "help" || command === "ajuda") {
      lines = [
        "projetos      ver meus projetos",
        "trajetoria    experiência e formação",
        "competencias  tecnologias que uso",
        "certificados  cursos e conquistas",
        "contato       falar comigo",
        "stack         listar tecnologias",
        "curriculo     abrir o currículo em PDF",
        "github        abrir meu GitHub",
        "tema          alternar claro/escuro",
        "cafe          (experimente)",
        "clear         limpar a tela",
      ];
    } else if (command in sections) {
      lines = [`abrindo ${command}…`];
      router.push(`/#${sections[command]}`);
    } else if (command === "whoami") {
      lines = [site.name, `${site.role} · ${site.location}`];
    } else if (command === "stack") {
      lines = Object.entries(skills).map(([group, items]) => `${group}: ${items.join(", ")}`);
    } else if (command === "curriculo") {
      lines = ["abrindo o PDF…"];
      window.open(withBase(site.resume), "_blank", "noopener");
    } else if (command === "github") {
      lines = [githubUrl];
      window.open(githubUrl, "_blank", "noopener");
    } else if (command === "tema") {
      lines = ["tema alternado."];
      toggleTheme();
    } else if (command === "cafe" || command === "café") {
      lines = ["☕ preparando…", "build otimizado com 100% mais cafeína."];
    } else if (command === "colmeia") {
      lines = ["⬡⬡⬡  cada célula faz uma coisa só,", " ⬡⬡⬡ e juntas sustentam a colmeia inteira."];
    } else if (command.startsWith("sudo")) {
      lines = ["boa tentativa. aqui quem manda é o café."];
    } else if (command === "ls") {
      lines = projects.map((project) => project.slug);
    } else {
      lines = [`comando não encontrado: ${raw.trim().slice(0, 40)}`, "digite help para ver os comandos."];
    }

    setHistory((current) => [...current, { command: raw.trim(), lines }]);
    requestAnimationFrame(() => {
      bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
    });
  };

  return (
    <div className="card overflow-hidden shadow-2xl shadow-black/20" role="group" aria-label="Terminal interativo">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden />
        <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden />
        <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden />
        <span className="ml-3 font-mono text-xs text-muted">lucas@portfolio: ~</span>
      </div>

      <div
        ref={bodyRef}
        className="h-72 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
        onClick={(event) => (event.currentTarget.querySelector("input") as HTMLInputElement | null)?.focus()}
      >
        {history.map((entry, index) => (
          <div key={index} className="mb-3">
            <p>
              <span className="text-accent">❯</span> {entry.command}
            </p>
            {entry.lines.map((line, lineIndex) => (
              <p key={lineIndex} className="whitespace-pre-wrap text-muted">
                {line}
              </p>
            ))}
          </div>
        ))}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(value);
            setValue("");
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor="terminal-input" className="text-accent">
            ❯
          </label>
          <input
            id="terminal-input"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="digite help"
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted/60"
          />
        </form>
      </div>
    </div>
  );
}
