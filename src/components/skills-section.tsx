import { skills } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        id="skills-title"
        eyebrow="Competências"
        title="Tecnologias do dia a dia."
        description="O que uso para construir interfaces, APIs, integrações e protótipos de hardware."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items], index) => (
          <Reveal key={group} delay={index * 0.06}>
            <div className="card h-full p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-sm transition hover:border-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
