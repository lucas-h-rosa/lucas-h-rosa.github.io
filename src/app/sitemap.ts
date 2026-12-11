import type { MetadataRoute } from "next";
import { getProjects } from "@/data/github-projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const base = site.url.replace(/\/$/, "");
  return [
    { url: `${base}/` },
    { url: `${base}/curriculo/` },
    ...projects.map((project) => ({ url: `${base}/projects/${project.slug}/` })),
  ];
}
