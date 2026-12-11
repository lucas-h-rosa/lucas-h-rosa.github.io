import { site } from "./site";

type GitHubProfile = { avatarUrl: string | null };

// Busca o avatar do GitHub na hora do build (o site é estático). Se a API estiver
// fora do ar ou limitar as requisições, o herói cai para a foto local.
export async function getGitHubProfile(): Promise<GitHubProfile> {
  try {
    const response = await fetch(`https://api.github.com/users/${site.githubUser}`, {
      cache: "force-cache",
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return { avatarUrl: null };
    const data = (await response.json()) as { avatar_url?: string };
    return { avatarUrl: data.avatar_url ? `${data.avatar_url}&s=160` : null };
  } catch {
    return { avatarUrl: null };
  }
}
