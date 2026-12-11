import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";
import { FooterQuip } from "./footer-quip";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. <FooterQuip />
        </p>
        <div className="flex items-center gap-4">
          <p className="font-mono text-xs">{site.location}</p>
          <a
            href="#conteudo"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs transition hover:border-accent hover:text-fg"
          >
            Voltar ao topo <ArrowUp className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
