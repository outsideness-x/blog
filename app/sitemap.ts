import type { MetadataRoute } from "next";
import { works } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/projects",
    "/contacts",
    ...works.map((p) => `/projects/${p.slug}`),
    "/playground",
  ].map((route) => ({ url: `${SITE_URL}${route}` }));
}
