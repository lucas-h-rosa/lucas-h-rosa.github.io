"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, FileText, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { RotatingWord } from "./rotating-word";
import { StatusStrip } from "./status-strip";
import { TerminalCard } from "./terminal-card";
import { githubUrl, site, withBase } from "@/data/site";
import { skills } from "@/data/profile";

const marqueeItems = Object.values(skills).flat();
const headlineWords = ["código", "integrações", "automações", "robôs", "muito café"] as const;

export function Hero({ avatarUrl, projectSlugs }: { avatarUrl: string | null; projectSlugs: string[] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <StatusStrip />
      <div className="aurora" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-[-12rem] h-[28rem] w-[56rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-yellow opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-yellow" />
            </span>
            Aberto a oportunidades e projetos
          </div>

          <div className="mt-6 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarUrl ?? withBase("/profile.jpg")}
              onError={(event) => {
                const fallback = withBase("/profile.jpg");
                if (!event.currentTarget.src.endsWith(fallback)) event.currentTarget.src = fallback;
              }}
              alt={`Foto de perfil de ${site.name} no GitHub`}
              width={64}
              height={64}
              className="size-16 rounded-2xl border border-line object-cover"
            />
            <div>
              <p className="font-medium">{site.name}</p>
              <p className="flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="size-3.5" aria-hidden /> {site.location}
              </p>
            </div>
          </div>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="sr-only">
              Eu conecto sistemas e pessoas com código, integrações, automações, robôs e muito café.
            </span>
            <span aria-hidden>
              Eu conecto sistemas e pessoas com <RotatingWord words={headlineWords} />
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{site.headline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="btn-primary px-5 font-medium"
            >
              Ver projetos <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={withBase(site.resume)}
              target="_blank"
              rel="noopener"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-5 font-medium transition hover:border-accent"
            >
              <FileText className="size-4" aria-hidden /> Currículo
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener"
              aria-label="GitHub"
              className="grid size-11 place-items-center rounded-xl border border-line text-muted transition hover:text-fg"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              className="grid size-11 place-items-center rounded-xl border border-line text-muted transition hover:text-fg"
            >
              <LinkedinIcon className="size-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <TerminalCard projectSlugs={projectSlugs} />
        </motion.div>
      </div>

      <div
        className="relative border-y border-line bg-surface/60 py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
        aria-hidden
      >
        <div className="marquee flex w-max gap-10 font-mono text-sm text-muted">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={index} className="flex items-center gap-10">
              {item}
              <span className="text-accent">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
