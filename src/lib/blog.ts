import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/**
 * Blog posts are Markdown files in /content/blog. The file name is the URL:
 *   content/blog/what-is-geo.md  ->  /blog/what-is-geo/
 * Files starting with "_" (like _template.md) are ignored.
 * Each file starts with a small header between --- lines (see _template.md).
 */
const DIR = path.join(process.cwd(), "content", "blog");

export type Post = {
  slug: string;
  title: string;
  /** Optional shorter title for the browser tab and Google (the H1 stays `title`). */
  seoTitle?: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  /** Optional service slug, so the post shows on that service page. */
  service?: string;
  /**
   * Optional cover image. Give the base path without size or extension, e.g.
   *   cover: /images/blog/my-post
   * and put my-post-1200.jpg, my-post-1200.webp and my-post-720.webp in public/images/blog.
   */
  cover?: string;
  coverAlt?: string;
  readMinutes: number;
  html: string;
};

function parseFrontmatter(raw: string) {
  const m = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if (!m) return { data: {} as Record<string, string>, body: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 1) continue;
    data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  return { data, body: m[2] };
}

let cache: Post[] | null = null;

export function getPosts(): Post[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  const posts = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file) => {
      const { data, body } = parseFrontmatter(fs.readFileSync(path.join(DIR, file), "utf8"));
      const words = body.split(/\s+/).filter(Boolean).length;
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title || file,
        seoTitle: data.seo_title || undefined,
        description: data.description || "",
        date: data.date || "",
        updated: data.updated || undefined,
        category: data.category || "SEO",
        service: data.service || undefined,
        cover: data.cover || undefined,
        coverAlt: data.cover_alt || undefined,
        readMinutes: Math.max(1, Math.round(words / 220)),
        html: marked.parse(body, { async: false }) as string,
      } satisfies Post;
    })
    // A post needs a date to be published.
    .filter((p) => Boolean(p.date))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return (cache = posts);
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
