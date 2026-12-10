"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons";
import { githubUrl, site } from "@/data/site";
import { Reveal } from "./reveal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sem permissão de área de transferência: o e-mail continua visível e clicável.
    }
  };

  const links = [
    { href: githubUrl, label: "GitHub", icon: <GithubIcon className="size-4" /> },
    { href: site.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="size-4" /> },
    { href: site.instagram, label: "Instagram", icon: <InstagramIcon className="size-4" /> },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full blur-3xl"
            style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
            aria-hidden
          />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contato</p>
          <h2 id="contact-title" className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Vamos conversar sobre o seu próximo projeto?
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Estou aberto a projetos de desenvolvimento e integração de sistemas, e a oportunidades na área de
            tecnologia.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 font-medium text-bg transition hover:brightness-110"
            >
              <Mail className="size-4" aria-hidden /> {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-medium transition hover:border-accent"
            >
              {copied ? <Check className="size-4 text-accent" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              {copied ? "Copiado!" : "Copiar e-mail"}
            </button>
          </div>

          <ul className="mt-6 flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg"
                >
                  {link.icon} {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
