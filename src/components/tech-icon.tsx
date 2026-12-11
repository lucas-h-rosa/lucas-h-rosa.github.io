import {
  siArduino,
  siClaude,
  siClaudecode,
  siCss,
  siDocker,
  siEspressif,
  siFastapi,
  siFlask,
  siGit,
  siGithub,
  siGithubcopilot,
  siHtml5,
  siJavascript,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siSpringboot,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";
import { Box, Braces, Cable, Database, Sparkles, Webhook, type LucideIcon } from "lucide-react";

// Logos de marca vêm do simple-icons; o que não é uma marca (SQL, REST, CAD...)
// usa um ícone genérico, e o que não tem nenhum dos dois cai no monograma.
const brands: Record<string, SimpleIcon> = {
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  Vue: siVuedotjs,
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  Python: siPython,
  Flask: siFlask,
  FastAPI: siFastapi,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  ESP8266: siEspressif,
  Arduino: siArduino,
  Claude: siClaude,
  "Claude Code": siClaudecode,
  "GitHub Copilot": siGithubcopilot,
};

const generic: Record<string, LucideIcon> = {
  SQL: Database,
  "APIs REST": Braces,
  Webhooks: Webhook,
  WebSocket: Cable,
  CAD: Box,
  // O simple-icons não traz o logo da OpenAI, então vai um ícone genérico.
  ChatGPT: Sparkles,
};

// Marcas muito escuras ou muito claras somem em um dos temas; nelas usamos a
// cor do texto, que sempre contrasta com o fundo.
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function TechIcon({ name, className = "size-5" }: { name: string; className?: string }) {
  const brand = brands[name];
  if (brand) {
    const lum = luminance(brand.hex);
    const fill = lum < 0.12 || lum > 0.85 ? "currentColor" : `#${brand.hex}`;
    return (
      <svg viewBox="0 0 24 24" role="img" aria-label={brand.title} className={className} fill={fill}>
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = generic[name];
  if (Icon) return <Icon className={className} aria-hidden />;
  return (
    <span aria-hidden className="font-mono text-xs font-bold uppercase">
      {name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
    </span>
  );
}
