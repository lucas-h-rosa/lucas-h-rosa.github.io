"use client";

import { useState } from "react";
import { Folder, FolderOpen } from "lucide-react";
import { skills } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const groups = Object.entries(skills);

export function SkillsSection() {
  const [selected, setSelected] = useState(groups[0][0]);
  const items = skills[selected];

  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        id="skills-title"
        eyebrow="Tecnologias e ferramentas"
        title="Minha caixa de ferramentas."
        description="O que uso para construir interfaces, APIs, integrações e protótipos de hardware."
      />
      <Reveal>
        <div className="grid gap-6 md:grid-cols-[17rem_1fr]">
          <ul className="space-y-3" role="list">
            {groups.map(([group, list]) => {
              const active = group === selected;
              const Icon = active ? FolderOpen : Folder;
              return (
                <li key={group}>
                  <button
                    type="button"
                    onClick={() => setSelected(group)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between gap-3 border px-4 py-3 text-left text-sm transition ${
                      active
                        ? "border-fg bg-surface-2 font-medium shadow-[3px_3px_0_var(--hard)]"
                        : "border-line bg-surface text-muted hover:border-fg hover:text-fg"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`size-4 ${active ? "text-accent" : ""}`} aria-hidden />
                      {group}
                    </span>
                    <span
                      className={`grid min-w-6 place-items-center rounded-full px-1.5 font-mono text-[11px] font-semibold ${
                        active ? "bg-yellow text-black" : "bg-surface-2"
                      }`}
                    >
                      {list.length}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="corners min-h-[17rem] border border-dashed border-line p-5 sm:p-6">
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3" role="list" aria-label={selected}>
              {items.map((item) => (
                <li
                  key={item}
                  className="group flex items-center gap-3 border border-line bg-surface px-4 py-4 transition hover:border-fg hover:shadow-[3px_3px_0_var(--hard)]"
                >
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center bg-surface-2 font-mono text-xs font-bold uppercase text-accent transition group-hover:bg-brand group-hover:text-black"
                  >
                    {item.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
                  </span>
                  <span className="font-mono text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
