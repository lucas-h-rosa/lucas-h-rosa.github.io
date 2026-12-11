import type { Metadata } from "next";
import { getProjects } from "@/data/github-projects";
import { certificates, education, languages } from "@/data/profile";
import { site } from "@/data/site";
import { ResumeView } from "@/components/resume-view";

export const metadata: Metadata = {
  title: `${site.githubUser}@portfolio: ~/curriculo`,
  description: `Currículo de ${site.name}, sempre atualizado a partir do portfólio.`,
};

// O currículo é montado no build com os mesmos dados do portfólio (projetos do
// GitHub, certificados, formação), então nunca fica defasado em relação ao site.
export default async function ResumePage() {
  const projects = await getProjects();
  return (
    <ResumeView
      projects={projects.map(({ slug, name, stack }) => ({ slug, name, stack }))}
      certificates={certificates}
      education={education}
      languages={languages}
    />
  );
}
