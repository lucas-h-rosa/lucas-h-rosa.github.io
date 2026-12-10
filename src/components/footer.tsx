import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. Feito com Next.js e muito café.
        </p>
        <p className="font-mono text-xs">{site.location}</p>
      </div>
    </footer>
  );
}
