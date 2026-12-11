import { localProjects, projectGroups, type Project, type ProjectGroup } from "./projects";
import { site } from "./site";

// Projetos vindos do GitHub, resolvidos na hora do build (o site é estático).
//
// Convenção: cada repositório que deve aparecer no portfólio tem um arquivo
// `portfolio.json` na raiz. Os campos que faltarem nele são completados com a
// descrição, o site e os tópicos do repositório, e a capa cai para a primeira
// imagem do README. Se a API estiver fora do ar, vale a lista local.

// As URLs podem ser trocadas por variáveis de ambiente, o que permite testar a
// integração contra um servidor local sem depender da rede.
const API = process.env.GITHUB_API_URL ?? "https://api.github.com";
const RAW = process.env.GITHUB_RAW_URL ?? "https://raw.githubusercontent.com";

type Repo = {
  name: string;
  default_branch: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
};

type PortfolioFile = Partial<
  Pick<Project, "slug" | "name" | "tagline" | "problem" | "solution" | "detail" | "stack" | "demo" | "image" | "imageAlt" | "status" | "featured">
> & { group?: string; order?: number };

function headers(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function fetchText(url: string, init?: RequestInit): Promise<string | null> {
  try {
    const response = await fetch(url, { cache: "force-cache", signal: AbortSignal.timeout(8000), ...init });
    return response.ok ? await response.text() : null;
  } catch {
    return null;
  }
}

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

// Primeira imagem "de verdade" do README (ignora selos/badges).
export function firstReadmeImage(readme: string, rawBase: string): string | null {
  for (const match of readme.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) {
    const url = match[1];
    if (/shields\.io|badge|img\.shields|github\.com\/.*\/workflows/i.test(url)) continue;
    if (/^https?:\/\//.test(url)) return url;
    return `${rawBase}/${url.replace(/^\.?\//, "")}`;
  }
  return null;
}

// Converte o conteúdo de um `portfolio.json` + os dados do repositório em Project.
export function buildProject(
  file: PortfolioFile,
  repo: Repo,
  readmeImage: string | null,
  fallback?: Project,
): Project | null {
  const group = (file.group ?? fallback?.group) as ProjectGroup | undefined;
  if (!group || !projectGroups.includes(group)) {
    console.warn(`[portfolio] ${repo.name}: "group" inválido em portfolio.json`);
    return null;
  }

  const rawBase = `${RAW}/${site.githubUser}/${repo.name}/${repo.default_branch}`;
  const image = file.image
    ? /^https?:\/\//.test(file.image)
      ? file.image
      : `${rawBase}/${file.image.replace(/^\.?\//, "")}`
    : (readmeImage ?? fallback?.image);

  const topics = (repo.topics ?? []).filter((topic) => topic !== "portfolio");
  const stack = isStringArray(file.stack)
    ? file.stack
    : fallback?.stack ?? (topics.length > 0 ? topics : repo.language ? [repo.language] : []);

  return {
    slug: file.slug ?? fallback?.slug ?? repo.name,
    name: file.name ?? fallback?.name ?? repo.name,
    group,
    tagline: file.tagline ?? repo.description ?? fallback?.tagline ?? "",
    problem: file.problem ?? fallback?.problem ?? "",
    solution: file.solution ?? fallback?.solution ?? "",
    detail: file.detail ?? fallback?.detail ?? "",
    stack,
    repo: repo.name,
    demo: file.demo ?? (repo.homepage || undefined) ?? fallback?.demo,
    image,
    imageAlt: file.imageAlt ?? fallback?.imageAlt,
    status: file.status ?? fallback?.status,
    featured: file.featured ?? fallback?.featured,
  };
}

async function loadRemote(): Promise<Map<string, { project: Project; order: number }>> {
  const result = new Map<string, { project: Project; order: number }>();
  if (process.env.PORTFOLIO_REMOTE === "off") return result;

  const list = await fetchText(`${API}/users/${site.githubUser}/repos?per_page=100&type=owner&sort=updated`, {
    headers: headers(),
  });
  if (!list) return result;

  let repos: Repo[];
  try {
    repos = (JSON.parse(list) as Repo[]).filter((repo) => !repo.fork && !repo.archived);
  } catch {
    return result;
  }

  await Promise.all(
    repos.map(async (repo) => {
      const rawBase = `${RAW}/${site.githubUser}/${repo.name}/${repo.default_branch}`;
      const text = await fetchText(`${rawBase}/portfolio.json`);
      if (!text) return;

      let file: PortfolioFile;
      try {
        file = JSON.parse(text) as PortfolioFile;
      } catch {
        console.warn(`[portfolio] ${repo.name}: portfolio.json não é um JSON válido`);
        return;
      }

      const fallback = localProjects.find((item) => item.repo === repo.name || item.slug === file.slug);
      let readmeImage: string | null = null;
      if (!file.image) {
        const readme = await fetchText(`${rawBase}/README.md`);
        readmeImage = readme ? firstReadmeImage(readme, rawBase) : null;
      }

      const project = buildProject(file, repo, readmeImage, fallback);
      if (project) result.set(project.slug, { project, order: typeof file.order === "number" ? file.order : 999 });
    }),
  );
  return result;
}

let cache: Promise<Project[]> | null = null;

// Lista final: o que vier do GitHub vence; o que só existe localmente continua
// aparecendo (projetos ainda não publicados ou sem portfolio.json).
export function getProjects(): Promise<Project[]> {
  cache ??= (async () => {
    const remote = await loadRemote();
    const entries = localProjects.map((project, index) => ({
      project: remote.get(project.slug)?.project ?? project,
      order: remote.get(project.slug)?.order ?? index,
    }));
    for (const [slug, item] of remote) {
      if (!localProjects.some((project) => project.slug === slug)) entries.push(item);
    }
    return entries.sort((a, b) => a.order - b.order).map((entry) => entry.project);
  })();
  return cache;
}
