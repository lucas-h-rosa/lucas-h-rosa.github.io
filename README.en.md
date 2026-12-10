# Portfolio — Lucas Hochmann Rosa

![LinkedIn](https://img.shields.io/badge/LinkedIn-lucas--hochmann--rosa-0A66C2?logo=linkedin&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)

[🇧🇷 Português](README.md) | 🇺🇸 English

> A site to showcase my projects, background, certificates and résumé.

## Overview

Personal portfolio built with Next.js using **static export**: `npm run build` produces plain HTML in `out/`, which runs on Vercel, GitHub Pages or any static host, with no server.

All content comes from typed files in `src/data/`. To add a project, just add an item to `projects.ts`: the card, its own page, the sitemap entry and the search result are generated automatically.

## Features

- Hero with an **interactive terminal** (`help`, `stack`, `projetos`, `tema`…).
- **Command palette** (`Ctrl K`) to jump to sections, projects and actions.
- Project showcase with **category filter** and a **case-study page** per project.
- Experience, education and skills.
- Certificates with search and category filter.
- Dark (default) and light themes, with no flash on load.
- Accessible: skip link, visible focus, `aria-*`, `prefers-reduced-motion` support.
- SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt` and structured data (JSON-LD).

## Table of Contents

- [Architecture](#architecture)
- [Technologies](#technologies)
- [Project Build Rules](#project-build-rules)
- [Requirements](#requirements)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running](#running)
- [Deploy](#deploy)
- [Author](#author)

## Architecture

```
portfolio-web/
├── src/
│   ├── app/                  # Routes (App Router)
│   │   ├── page.tsx          # Home page
│   │   ├── projects/[slug]/  # Case study for each project
│   │   ├── sitemap.ts        # sitemap.xml
│   │   └── robots.ts         # robots.txt
│   ├── components/           # Sections and UI components
│   └── data/                 # Content: site, projects, profile and certificates
├── public/                   # Images, photo and résumé PDF
└── .github/workflows/        # Automatic deploy to GitHub Pages
```

## Technologies

- [Next.js](https://nextjs.org/) (App Router, static export) and React
- TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Motion](https://motion.dev/) for animations
- [lucide-react](https://lucide.dev/) for icons

## Project Build Rules

- **Logic in English**: identifiers, routes (`/projects/...`), file and folder names.
- **Comments and documentation in Portuguese**: comments only when they explain a non-obvious why.
- **User-facing interface in Portuguese**: every text shown to the visitor.

## Requirements

- Node.js 20 or newer.

## Installation

```powershell
npm install
```

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL (sitemap, robots and metadata) | `https://example.com` |
| `NEXT_PUBLIC_BASE_PATH` | Subpath on project GitHub Pages (e.g. `/portfolio-web`) | empty |

## Running

```powershell
npm run dev
```

Open `http://localhost:3000`. To produce the final build:

```powershell
npm run build
```

## Deploy

- **Vercel**: import the repository. Next.js is detected automatically; nothing to configure.
- **GitHub Pages**: in *Settings → Pages*, choose *GitHub Actions*. The `pages.yml` workflow publishes on every push to `main`. For a project repository, create the `PAGES_BASE_PATH` variable with `/repository-name`.

## License

Licensed under [MIT](LICENSE). Free use, modification and distribution, as long as the copyright notice is kept.

## Author

**Lucas Hochmann Rosa** — [LinkedIn](https://www.linkedin.com/in/lucas-hochmann-rosa) · [Email](mailto:contato.lucashrosa@gmail.com)
