// Fonte única dos dados pessoais e de links. Para trocar de conta do GitHub,
// basta alterar `githubUser`.
export const site = {
  name: "Lucas Hochmann Rosa",
  role: "Desenvolvedor Full Stack",
  location: "Chapecó, SC",
  email: "contato.lucashrosa@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  githubUser: "lucas-h-rosa",
  // Nome do repositório do portfólio; aparece no caminho da janela "Sobre".
  repo: process.env.NEXT_PUBLIC_REPO ?? "portfolio-web",
  linkedin: "https://www.linkedin.com/in/lucas-hochmann-rosa",
  instagram: "https://www.instagram.com/lucas_h_rosa/",
  resume: "/files/Lucas-Hochmann-Rosa-Curriculo.pdf",
  headline:
    "Construo aplicações web, integrações e automações que funcionam de verdade, e estudo segurança da informação para que continuem assim.",
  summary:
    "Desenvolvedor em formação, com experiência prática em sistemas internos, interfaces web, automação de relatórios, APIs REST e bancos de dados. Atuo com programação e CAD em robótica competitiva e busco projetos de desenvolvimento e integração de sistemas, construindo uma trajetória em engenharia de cibersegurança.",
} as const;

export const githubUrl = `https://github.com/${site.githubUser}`;

export function repoUrl(repo: string) {
  return `${githubUrl}/${repo}`;
}

// Prefixo para arquivos de /public em tags nativas (<img>, <a href>).
export function withBase(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
