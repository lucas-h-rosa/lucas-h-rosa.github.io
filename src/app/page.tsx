import { Hero } from "@/components/hero";
import { AboutSection } from "@/components/about-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { CertificatesSection } from "@/components/certificates-section";
import { ContactSection } from "@/components/contact-section";
import { getGitHubProfile } from "@/data/github";
import { githubUrl, site } from "@/data/site";

// Dados estruturados para buscadores entenderem quem é a pessoa do site.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Chapecó", addressRegion: "SC", addressCountry: "BR" },
  sameAs: [githubUrl, site.linkedin, site.instagram],
};

export default async function Home() {
  const { avatarUrl } = await getGitHubProfile();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero avatarUrl={avatarUrl} />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <CertificatesSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
