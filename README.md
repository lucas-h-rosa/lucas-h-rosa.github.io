# 🌐 Portfólio - Lucas Hochmann Rosa

<p align="center">
  <a href="https://github.com/lucas-h-rosa/lucas-h-rosa.github.io">
    <img src="https://img.shields.io/badge/GitHub-lucas--h--rosa.github.io-181717?style=for-the-badge&logo=github" alt="GitHub do repositório">
  </a>
  <a href="https://www.linkedin.com/in/lucas-hochmann-rosa">
    <img src="https://img.shields.io/badge/LinkedIn-Lucas_Hochmann_Rosa-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn Lucas Hochmann Rosa">
  </a>
  <a href="https://lucas-h-rosa.github.io">
    <img src="https://img.shields.io/badge/Site-Online-06B6D4?style=for-the-badge" alt="Site">
  </a>
  <a href="#-tecnologias">
    <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js">
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/Licença-MIT-2ea44f?style=for-the-badge" alt="Licença MIT">
  </a>
</p>

<p align="center">🇧🇷 Português · <a href="README.en.md">🇺🇸 English</a></p>

> Um site para expor meus projetos, trajetória, certificados e currículo.

---

## 📌 Visão Geral

Portfólio pessoal feito com Next.js em **export estático**: o `npm run build` gera HTML puro na pasta `out/`, que roda na Vercel, no GitHub Pages ou em qualquer hospedagem estática, sem servidor.

Todo o conteúdo vem de arquivos tipados em `src/data/`. Para adicionar um projeto, basta incluir um item em `projects.ts`: o card, a página própria, o sitemap e a busca são gerados sozinhos.

---

## ✨ Funcionalidades

- Herói com **terminal interativo** (`help`, `stack`, `projetos`, `tema`…).
- **Paleta de comandos** (`Ctrl K`) para ir a seções, projetos e ações.
- Vitrine de projetos com **filtro por categoria** e **página de estudo de caso** por projeto.
- Trajetória, formação e competências.
- Certificados com busca e filtro por categoria.
- Tema escuro (padrão) e claro, sem "flash" no carregamento.
- Acessível: link de pular conteúdo, foco visível, `aria-*`, respeito a `prefers-reduced-motion`.
- SEO: metadados, Open Graph, `sitemap.xml`, `robots.txt` e dados estruturados (JSON-LD).

---

## 🧭 Sumário

- [Arquitetura](#️-arquitetura)
- [Tecnologias](#-tecnologias)
- [Regras de construção do projeto](#-regras-de-construção-do-projeto)
- [Requisitos](#️-requisitos)
- [Instalação](#-instalação)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Integração com o GitHub](#-integração-com-o-github)
- [Execução](#️-execução)
- [Deploy](#-deploy)
- [Autor](#‍-autor)
- [Licença](#-licença)

---

## 🏗️ Arquitetura

```
portfolio-web/
├── src/
│   ├── app/                  # Rotas (App Router)
│   │   ├── page.tsx          # Página inicial
│   │   ├── projects/[slug]/  # Estudo de caso de cada projeto
│   │   ├── sitemap.ts        # sitemap.xml
│   │   └── robots.ts         # robots.txt
│   ├── components/           # Seções e componentes de interface
│   └── data/                 # Conteúdo: site, projetos, perfil e certificados
├── public/                   # Imagens, foto e currículo em PDF
└── .github/workflows/        # Deploy automático no GitHub Pages
```

---

## 🧰 Tecnologias

- [Next.js](https://nextjs.org/) (App Router, export estático) e React
- TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Motion](https://motion.dev/) para animações
- [lucide-react](https://lucide.dev/) para ícones

---

## 📐 Regras de construção do projeto

- **Lógica em inglês**: identificadores, rotas (`/projects/...`), nomes de arquivo e pastas.
- **Comentários e documentação em português**: comentários só quando explicam um porquê não óbvio.
- **Interface em português**: todo texto exibido ao visitante.

---

## ⚙️ Requisitos

- Node.js 20 ou superior.

---

## 🔧 Instalação

```powershell
npm install
```

---

## 🔐 Variáveis de Ambiente

| Variável | Descrição | Padrão |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública do site (sitemap, robots e metadados) | `https://lucas-h-rosa.github.io` |
| `NEXT_PUBLIC_BASE_PATH` | Subcaminho no GitHub Pages de projeto (ex.: `/portfolio-web`) | vazio |
| `NEXT_PUBLIC_REPO` | Nome do repositório do portfólio (exibido na janela "Sobre") | `lucas-h-rosa.github.io` |
| `GITHUB_TOKEN` | Opcional: eleva o limite da API do GitHub no build (60 → 5000 req/h) | vazio |
| `PORTFOLIO_REMOTE` | `off` ignora o GitHub e usa só a lista local | ativo |

---

## 🐙 Integração com o GitHub

A lista de projetos é montada **no build** a partir dos repositórios públicos de `githubUser` (em `src/data/site.ts`). Um repositório entra no portfólio quando tem um `portfolio.json` na raiz (esquema em [`docs/portfolio.schema.json`](docs/portfolio.schema.json)):

```json
{
  "name": "Garden Monitor Web",
  "group": "Robótica e IoT",
  "tagline": "Monitoramento de horta com ESP8266 e interface web.",
  "problem": "...",
  "solution": "...",
  "detail": "...",
  "stack": ["Next.js", "PostgreSQL", "ESP8266"],
  "order": 1,
  "image": "docs/cover.webp",
  "imageAlt": "Painel do projeto."
}
```

O que não estiver no arquivo é completado pelo repositório: `tagline` ← descrição, `demo` ← campo *Website*, `stack` ← tópicos e a capa ← primeira imagem do `README.md`. Se a API do GitHub falhar, vale a lista local de `src/data/projects.ts`. Como o site é estático, **mudanças nos repositórios só aparecem após um novo build**; um agendamento diário no GitHub Actions resolve isso.

---

## ▶️ Execução

```powershell
npm run dev
```

Acesse `http://localhost:3000`. Para gerar a versão final:

```powershell
npm run build
```

---

## 🌐 Deploy

- **Vercel**: importe o repositório. O Next.js é detectado sozinho e nada precisa ser configurado.
- **GitHub Pages**: em *Settings → Pages*, escolha *GitHub Actions*. O workflow `pages.yml` publica a cada push na `main`. Também reconstrói todo dia, para trazer os projetos novos do GitHub. O repositório precisa se chamar `lucas-h-rosa.github.io`.

---

## 👨‍💻 Autor

**Lucas Hochmann Rosa**

- GitHub: <https://github.com/lucas-h-rosa>
- Site: <https://lucas-h-rosa.github.io>
- LinkedIn: <https://www.linkedin.com/in/lucas-hochmann-rosa>
- E-mail: contato.lucashrosa@gmail.com

---

## 📄 Licença

Licenciado sob [MIT](LICENSE). Uso, modificação e distribuição livres, mantendo o aviso de direitos autorais.

---
