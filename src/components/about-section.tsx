import { ArrowUpRight, Bot, Code2, GraduationCap, ShieldCheck } from "lucide-react";
import { certificates, education, skills } from "@/data/profile";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { CountUp } from "./count-up";
import { Reveal } from "./reveal";

const technologies = new Set(Object.values(skills).flat()).size;

const now = [
  { icon: Code2, text: "Web, integrações e automação" },
  { icon: ShieldCheck, text: "Estudando segurança da informação" },
  { icon: Bot, text: "Robôs FTC com a WestSharks" },
];

const numbers = [
  { value: projects.length, label: "projetos" },
  { value: certificates.length, label: "certificados" },
  { value: technologies, label: "tecnologias" },
];

// Bento: blocos de tamanhos diferentes, cada um com uma informação só.
export function AboutSection() {
  const course = education[0];

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 pt-20">
      <h2 id="about-title" className="sr-only">
        Sobre mim
      </h2>
      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <div className="card flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Sobre</p>
            <p className="text-xl font-medium leading-relaxed tracking-tight sm:text-2xl">{site.summary}</p>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="md:col-span-2">
          <div className="card h-full p-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Agora</p>
            <ul className="mt-4 space-y-3">
              {now.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-accent">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="pt-1.5 leading-snug">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2">
          <div className="card h-full p-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Em números</p>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-center md:grid-cols-1 md:text-left lg:grid-cols-3 lg:text-center">
              {numbers.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="text-gradient text-3xl font-semibold tracking-tight">
                    <CountUp value={item.value} />
                  </dd>
                  <p className="text-xs text-muted" aria-hidden>
                    {item.label}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="md:col-span-2">
          <div className="card h-full p-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Formação</p>
            <div className="mt-4 flex items-start gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-accent">
                <GraduationCap className="size-4" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-medium leading-snug">{course.title}</p>
                <p className="mt-1 text-xs text-muted">
                  {course.organization} · {course.period}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18} className="md:col-span-2">
          <a
            href="#contact"
            className="card group flex h-full items-center justify-between gap-4 p-6 transition hover:border-accent"
          >
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.2em] text-accent">Contato</span>
              <span className="mt-3 block text-lg font-semibold tracking-tight">Vamos conversar?</span>
              <span className="mt-1 block text-sm text-muted">Aberto a vagas e projetos.</span>
            </span>
            <ArrowUpRight
              className="size-6 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              aria-hidden
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
