"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Globe, Mail, MapPin, Phone, Printer } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { resumeContact, resumeVariants, type ResumeVariantId } from "@/data/resume";
import { githubUrl, site } from "@/data/site";
import type { Certificate } from "@/data/profile";

type Props = {
  projects: { slug: string; name: string; stack: string[] }[];
  certificates: Certificate[];
  education: readonly { title: string; organization: string; period: string }[];
  languages: string[];
};

const bare = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function ResumeView({ projects, certificates, education, languages }: Props) {
  const [variantId, setVariantId] = useState<ResumeVariantId>("tech");
  const variant = resumeVariants[variantId];
  const router = useRouter();

  // Volta exatamente para onde a pessoa estava; sem histórico (link aberto
  // direto numa aba nova), cai na página inicial.
  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  const picked = variant.certificatePicks
    .map((pick) => certificates.find((item) => item.title.includes(pick)))
    .filter((item): item is Certificate => Boolean(item));

  const contacts = [
    { icon: <MapPin />, text: resumeContact.area },
    { icon: <Phone />, text: resumeContact.phone },
    { icon: <Mail />, text: site.email },
    { icon: <Globe />, text: bare(site.url) },
    { icon: <GithubIcon />, text: bare(githubUrl) },
    { icon: <LinkedinIcon />, text: bare(site.linkedin) },
  ];

  return (
    <div className="resume-page mx-auto max-w-[230mm] px-4 py-10">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={goBack} className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
          <ArrowLeft className="size-4" aria-hidden /> Voltar
        </button>
        <div className="flex flex-wrap items-center gap-3">
          <div role="tablist" aria-label="Versão do currículo" className="flex rounded-md border border-line bg-surface p-1">
            {Object.values(resumeVariants).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === variantId}
                onClick={() => setVariantId(item.id)}
                className={`rounded px-3 py-1.5 font-mono text-xs transition ${
                  item.id === variantId ? "bg-brand text-black" : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => window.print()} className="btn-primary px-4 text-sm font-medium">
            <Printer className="size-4" aria-hidden /> Baixar PDF
          </button>
        </div>
      </div>
      <p className="no-print mb-4 font-mono text-xs text-muted">
        Para salvar, escolha &quot;Salvar como PDF&quot; no destino da impressão e desative cabeçalhos e rodapés.
      </p>

      <div className="resume-scroll">
        <article className="resume-sheet" aria-label={`Currículo de ${site.name}`}>
          <header className="r-head">
            <div className="r-grid" aria-hidden />
            <h1>{site.name}</h1>
            <p className="r-role">{variant.role}</p>
            <span className="r-bar" aria-hidden />
            <p className="r-pill">{variant.availability}</p>
            <ul className="r-contacts">
              {contacts.map((contact) => (
                <li key={contact.text}>
                  {contact.icon}
                  {contact.text}
                </li>
              ))}
            </ul>
          </header>

          <div className="r-body">
            <div className="r-main">
              <section>
                <h2>Perfil profissional</h2>
                <p className="r-text">{variant.summary}</p>
              </section>

              <section>
                <h2>Experiência</h2>
                <ol className="r-timeline">
                  {variant.experience.map((item) => (
                    <li key={item.title}>
                      <h3>{item.title}</h3>
                      <p className="r-meta">
                        {item.organization} · {item.period}
                      </p>
                      <p className="r-text">{item.description}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {variant.highlights === "projects" ? (
                <section>
                  <h2>Projetos em destaque</h2>
                  <ul className="r-cards">
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <strong>{project.name}</strong>
                        <span>{project.stack.slice(0, 4).join(" · ")}</span>
                      </li>
                    ))}
                    <li className="r-more">
                      <strong>e muitos outros</strong>
                      <span>{bare(site.url)}</span>
                    </li>
                  </ul>
                </section>
              ) : (
                <section>
                  <h2>Áreas de interesse</h2>
                  <ul className="r-cards r-cards-one">
                    {variant.interests?.map((item) => (
                      <li key={item.title}>
                        <strong>{item.title}</strong>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <section>
                <h2>Idiomas</h2>
                {languages.map((item) => (
                  <p key={item} className="r-lang">
                    {item}
                  </p>
                ))}
              </section>
            </div>

            <aside className="r-side">
              <section>
                <h2>Competências</h2>
                {Object.entries(variant.skills).map(([group, items]) => (
                  <div key={group} className="r-group">
                    <h3>{group}</h3>
                    <p>{items.join(" · ")}</p>
                  </div>
                ))}
              </section>

              <section>
                <h2>Formação</h2>
                {education.map((item) => (
                  <div key={item.title} className="r-group">
                    <h3>{item.title}</h3>
                    <p>
                      {item.organization} · {item.period}
                    </p>
                  </div>
                ))}
              </section>

              <section>
                <h2>Cursos e certificados</h2>
                {picked.map((item) => (
                  <div key={item.id} className="r-group">
                    <h3>{item.title.replace(/^IA na Prática - /, "").replace(/ — .*/, "")}</h3>
                    <p>
                      {item.issuer.split(" · ")[0]}
                      {item.hours ? ` · ${item.hours} h` : ""} · {item.year}
                    </p>
                  </div>
                ))}
                <p className="r-link">e outros em {bare(site.url)}</p>
              </section>

            </aside>
          </div>

          <footer className="r-foot">{bare(site.url)}</footer>
        </article>
      </div>
    </div>
  );
}
