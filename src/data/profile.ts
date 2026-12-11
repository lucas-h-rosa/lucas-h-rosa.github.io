import certificatesData from "./certificates.json";

export const experience = [
  {
    title: "Jovem Aprendiz em TI",
    organization: "Transportes Gral",
    period: "abr/2025 – ago/2026",
    description:
      "Desenvolvimento de sistemas internos, interfaces em React, automação de relatórios e integração de APIs e bancos de dados para apoiar processos operacionais e administrativos.",
  },
  {
    title: "Programação, Engenharia e CAD",
    organization: "WestSharksFTC · SESI SENAI",
    period: "abr/2024 – atual",
    description:
      "Programação, modelagem CAD e desenvolvimento de soluções tecnológicas para competições FIRST Tech Challenge.",
  },
] as const;

export const education = [
  {
    title: "Técnico em Desenvolvimento de Sistemas",
    organization: "SENAC",
    period: "2025 – 2026 · concluído",
  },
  {
    title: "Ensino Médio STEAM",
    organization: "SESI",
    period: "2024 – 2026 · concluído",
  },
  {
    title: "Assistente Administrativo",
    organization: "SEST SENAT",
    period: "Módulo concluído em 2026 · 160 h",
  },
] as const;

export const skills: Record<string, string[]> = {
  "Front-end": ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue"],
  "Back-end": ["Java", "Spring Boot", "Python", "Flask", "FastAPI", "Node.js"],
  "Dados e integrações": ["SQL", "PostgreSQL", "MySQL", "APIs REST", "Webhooks", "WebSocket"],
  Ferramentas: ["Git", "GitHub", "Docker", "ESP8266", "Arduino", "CAD"],
  "IA e agentes": ["Claude", "Claude Code", "ChatGPT", "GitHub Copilot"],
};

export const languages = [
  "Português — nativo",
  "Inglês — A2 (CEFR), Pearson Benchmark Test de 2024",
];

export type Certificate = {
  id: string;
  title: string;
  category: string;
  kind: string;
  issuer: string;
  hours: number | null;
  year: string;
  url: string;
};

export const certificates = certificatesData as Certificate[];
