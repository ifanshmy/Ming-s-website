import type { MetadataRoute } from "next";
import { journal, projects, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: new Date() },
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}/`, lastModified: new Date(p.updated) })),
    ...journal.posts.map((p) => ({ url: `${site.url}/journal/${p.slug}/`, lastModified: new Date(p.date) })),
  ];
}
