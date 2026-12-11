export type ProjectGroup = "Web" | "Integração" | "Robótica e IoT" | "IA" | "Desktop";

export type Project = {
  slug: string;
  name: string;
  group: ProjectGroup;
  tagline: string;
  problem: string;
  solution: string;
  detail: string;
  stack: string[];
  repo?: string;
  demo?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  status?: string;
};

export const projectGroups: ProjectGroup[] = [
  "Web",
  "Integração",
  "Robótica e IoT",
  "IA",
  "Desktop",
];
