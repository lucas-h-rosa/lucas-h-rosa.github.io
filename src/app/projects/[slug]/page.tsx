import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { repoUrl, site } from "@/data/site";
import { GithubIcon } from "@/components/icons";
import { ProjectCover } from "@/components/project-cover";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${site.name}`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const blocks = [
    { title: "O problema", text: project.problem },
    { title: "A solução", text: project.solution },
    { title: "Detalhes", text: project.detail },
  ];

  return (
    <article className="mx-auto max-w-4xl px-5 py-12">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg"
      >
        <ArrowLeft className="size-4" aria-hidden /> Todos os projetos
      </Link>

      <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {project.group}
        {project.status ? ` · ${project.status}` : ""}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{project.tagline}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 font-medium text-bg transition hover:brightness-110"
          >
            Abrir demonstração <ArrowUpRight className="size-4" aria-hidden />
          </a>
        )}
        {project.repo && (
          <a
            href={repoUrl(project.repo)}
            target="_blank"
            rel="noopener"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-5 font-medium transition hover:border-accent"
          >
            <GithubIcon className="size-4" /> Ver código
          </a>
        )}
      </div>

      <ProjectCover project={project} className="group card mt-10 h-64 sm:h-96" />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {blocks.map((block) => (
          <section key={block.title} className="card p-5">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent">{block.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{block.text}</p>
          </section>
        ))}
      </div>

      <section className="mt-10" aria-labelledby="stack-title">
        <h2 id="stack-title" className="font-mono text-xs uppercase tracking-widest text-accent">
          Tecnologias
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-sm">
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <Link
        href={`/projects/${next.slug}/`}
        className="card card-hover mt-14 flex items-center justify-between p-5"
      >
        <span>
          <span className="block font-mono text-xs uppercase tracking-widest text-muted">Próximo projeto</span>
          <span className="mt-1 block text-lg font-semibold">{next.name}</span>
        </span>
        <ArrowRight className="size-5 text-accent" aria-hidden />
      </Link>
    </article>
  );
}
