import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience, languages } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        id="experience-title"
        eyebrow="Trajetória"
        title="Onde aprendi a construir."
        description="Experiência prática em TI e em robótica competitiva, junto com a formação técnica."
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <Briefcase className="size-4 text-accent" aria-hidden /> Experiência
          </h3>
          <ol className="relative space-y-6 border-l border-line pl-6">
            {experience.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={index * 0.08}>
                  <span
                    className="absolute -left-[5px] mt-2 size-2.5 rounded-full bg-accent ring-4 ring-bg"
                    aria-hidden
                  />
                  <p className="font-mono text-xs text-accent">{item.period}</p>
                  <h4 className="mt-1 text-lg font-semibold">{item.title}</h4>
                  <p className="text-sm text-muted">{item.organization}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <GraduationCap className="size-4 text-accent" aria-hidden /> Formação
          </h3>
          <ul className="space-y-3">
            {education.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={index * 0.08}>
                  <div className="card p-5">
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted">{item.organization}</p>
                    <p className="mt-1 font-mono text-xs text-accent">{item.period}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">Idiomas</p>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            {languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
