import { experience, skills } from "./profile";
import { site } from "./site";

// Dados exclusivos do currículo. O telefone fica só aqui, de propósito: não
// aparece no restante do portfólio.
export const resumeContact = {
  phone: "(49) 99907-9270",
  area: "Chapecó, SC",
};

export type ResumeVariantId = "tech" | "general";

export type ResumeVariant = {
  id: ResumeVariantId;
  label: string;
  role: string;
  availability: string;
  summary: string;
  experience: readonly { title: string; organization: string; period: string; description: string }[];
  skills: Record<string, string[]>;
  // Trechos de títulos de certificados; os dados vêm de certificates.json.
  certificatePicks: string[];
  // "projects" lista os projetos do GitHub; "interests" usa os blocos abaixo.
  highlights: "projects" | "interests";
  interests?: { title: string; text: string }[];
};

export const resumeVariants: Record<ResumeVariantId, ResumeVariant> = {
  tech: {
    id: "tech",
    label: "Tecnologia",
    role: site.role,
    availability: "Disponível para projetos freelancer, terceirizados ou por demanda",
    summary: site.summary,
    // No currículo a equipe aparece pelo nome, como no perfil geral.
    experience: experience.map((item) => {
      if (item.title === "Programação, Engenharia e CAD") {
        return { ...item, title: "Equipe de Robótica - WestSharksFTC", organization: "SESI SENAI" };
      }
      if (item.title === "Jovem Aprendiz em TI") {
        return { ...item, title: "Jovem Aprendiz - Tecnologia da Informação" };
      }
      return item;
    }),
    // Palavras-chave visíveis para triagem automática (ATS), só do que já fiz.
    skills: {
      ...skills,
      "Dados e integrações": [...skills["Dados e integrações"], "Automação de processos"],
      Ferramentas: [...skills.Ferramentas, "Suporte técnico", "IoT"],
    },
    certificatePicks: [
      "Fundamentos da Inteligência Artificial",
      "Criação de prompts",
      "Innova IA - Pollen Week",
      "Java com Android Studio",
      "UniSENAI CAMP",
      "Design de robôs",
    ],
    highlights: "projects",
  },
  general: {
    id: "general",
    label: "Atendimento e geral",
    role: "Atendimento, Apoio Operacional & Tecnologia",
    availability: "Disponível para trabalho freelancer, terceirizado, por demanda ou efetivo",
    summary:
      "Profissional responsável e organizado, com experiência em ambiente corporativo, atendimento a demandas internas, uso de sistemas e resolução de problemas. Tenho facilidade com tecnologia, comunicação e aprendizado de novos processos.",
    experience: [
      {
        title: "Jovem Aprendiz - Tecnologia da Informação",
        organization: "Transportes Gral",
        period: "abr/2025 – ago/2026",
        description:
          "Apoio a demandas internas, organização de informações, uso de sistemas corporativos, elaboração automática de relatórios e contato com áreas operacionais e administrativas.",
      },
      {
        title: "Equipe de Robótica - WestSharksFTC",
        organization: "SESI SENAI",
        period: "abr/2024 – atual",
        description:
          "Trabalho em equipe, organização, cumprimento de prazos, solução de problemas e participação em atividades e competições.",
      },
    ],
    skills: {
      Atendimento: ["Atendimento ao cliente", "Comunicação clara e cordial", "Suporte e orientação"],
      "Administrativo": ["Rotinas administrativas", "Documentos e cadastros", "Registros e arquivos", "Relatórios"],
      Informática: ["Pacote Office", "Excel", "Word", "Sistemas corporativos", "Python", "Suporte técnico"],
      "Apoio operacional": ["Logística", "Conferência e separação", "Controle de estoque", "Agilidade e atenção aos detalhes"],
      "Perfil": ["Trabalho em equipe", "Proatividade", "Responsabilidade", "Organização", "Aprendizado rápido"],
    },
    certificatePicks: [
      "Microsoft Excel",
      "Líder pro Mundo",
      "IA para vendas",
      "IA para Recursos Humanos",
      "UniSENAI CAMP",
      "Innova IA - Pollen Week",
    ],
    highlights: "interests",
    interests: [
      { title: "Atendimento e recepção", text: "Contato com clientes, orientação, suporte e organização do ambiente." },
      { title: "Apoio operacional", text: "Estoque, conferência, separação, registros e apoio às rotinas da equipe." },
      { title: "Informática e administrativo", text: "Planilhas, sistemas, documentos, cadastros e organização de informações." },
    ],
  },
};
