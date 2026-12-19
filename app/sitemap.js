import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap() {
  const lastModified = "2026-12-19";
  return [
    { url: site.url, lastModified, priority: 1 },
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      lastModified,
      priority: 0.7,
    })),
  ];
}
