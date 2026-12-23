import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { nav, site } from "@/content/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: new URL(path, site.url).href }));
}
