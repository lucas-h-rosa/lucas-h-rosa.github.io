import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getProjects } from "@/data/github-projects";
import { site } from "@/data/site";
import { Header } from "@/components/header";
import { CodeRain } from "@/components/code-rain";
import { HexScatter } from "@/components/hex-scatter";
import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion-provider";
import { ScrollProgress } from "@/components/scroll-progress";
import { SpotlightEffect } from "@/components/spotlight-effect";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Título da aba no formato de prompt de terminal; o cartão de compartilhamento
  // (openGraph) mantém o nome e o cargo, que fazem mais sentido fora do navegador.
  title: `${site.githubUser}@portfolio: ~`,
  description: site.headline,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.headline,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Aplica o tema antes da hidratação para evitar o "flash" de tema errado.
// O padrão é escuro; só vira claro se o visitante escolheu isso antes.
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t!=="light")}catch(e){document.documentElement.classList.add("dark")}`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const projects = await getProjects();
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <MotionProvider>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-black"
          >
            Pular para o conteúdo
          </a>
          <CodeRain />
          <ScrollProgress />
          <SpotlightEffect />
          <Header projects={projects.map(({ slug, name }) => ({ slug, name }))} />
          <main id="conteudo" className="relative">
            <HexScatter />
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
