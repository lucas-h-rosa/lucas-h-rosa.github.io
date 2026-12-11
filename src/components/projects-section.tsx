"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projectGroups, type Project, type ProjectGroup } from "@/data/projects";
import { ProjectCover } from "./project-cover";
import { SectionHeading } from "./section-heading";

type Filter = "Todos" | ProjectGroup;
const filters: Filter[] = ["Todos", ...projectGroups];

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("Todos");
  const visible = projects.filter((project) => filter === "Todos" || project.group === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        id="projects-title"
        eyebrow="Projetos"
        title="Código, contexto e decisões."
        description="Todo projeto nasce de um problema. Abra um deles para ver a solução e o porquê de cada escolha técnica."
      />

      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={`border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
              filter === item
                ? "border-fg bg-brand/20 font-semibold text-fg shadow-[2px_2px_0_var(--hard)]"
                : "border-line text-muted hover:text-fg"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className={filter === "Todos" && index === 0 ? "lg:col-span-2" : ""}
            >
              <Link
                href={`/projects/${project.slug}/`}
                className="card card-hover group flex h-full flex-col overflow-hidden"
              >
                <ProjectCover
                  project={project}
                  className={filter === "Todos" && index === 0 ? "h-56 lg:h-64" : "h-44"}
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-accent">
                    {project.group}
                    {project.status ? ` · ${project.status}` : ""}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.tagline}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologias">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
