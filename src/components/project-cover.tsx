import type { Project } from "@/data/projects";
import { withBase } from "@/data/site";

// Gera um matiz estável a partir do slug, para projetos sem imagem.
function hueFrom(text: string) {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return hash;
}

export function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <div className={`overflow-hidden bg-surface-2 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={/^https?:\/\//.test(project.image) ? project.image : withBase(project.image)}
          alt={project.imageAlt ?? ""}
          loading="lazy"
          className="size-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const hue = hueFrom(project.slug);
  const initials = project.name
    .split(/[\s—-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 70% 22%), hsl(${(hue + 50) % 360} 70% 12%))`,
      }}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <span className="relative font-mono text-5xl font-semibold tracking-tighter text-white/90 transition duration-500 group-hover:scale-110">
        {initials}
      </span>
      <span className="absolute bottom-3 left-4 font-mono text-[11px] uppercase tracking-widest text-white/60">
        {project.stack[0]}
      </span>
    </div>
  );
}
