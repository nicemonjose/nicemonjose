import type { MetadataRoute } from "next";
import { services, site } from "@/data/site";
import { getPosts } from "@/lib/blog";

export const dynamic = "force-static";

// Built automatically from the pages, services and blog posts. No manual edits needed.
export default function sitemap(): MetadataRoute.Sitemap {
  const updated = site.updated;
  const pages = ["/", "/about/", "/services/", "/packages/", "/contact/", "/blog/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: updated })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}/`, lastModified: updated })),
    ...getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.updated ?? p.date })),
  ];
}
