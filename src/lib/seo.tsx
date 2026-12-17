import type { Metadata } from "next";
import { site } from "@/data/site";

const ogImage = { url: "/images/nicemon-jose-og.jpg", width: 1200, height: 630, alt: "Nicemon Jose, SEO, AEO and GEO expert in Kerala" };

/** Per-page metadata: title, description, canonical, Open Graph and Twitter in one call. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  /** Path with trailing slash, e.g. "/about/" */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      title: full,
      description,
      images: [ogImage],
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [site.url + "/about/"] } : {}),
    },
    twitter: { card: "summary_large_image", site: "@itsnicemonjose", title: full, description, images: [ogImage.url] },
  };
}

/** BreadcrumbList JSON-LD from [label, path] pairs (Home is added automatically). */
export function breadcrumbLd(items: [string, string][]) {
  const all: [string, string][] = [["Home", "/"], ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path}` })),
  };
}

/** Wraps graph nodes in a JSON-LD script element. */
export function JsonLd({ graph }: { graph: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}

export const personRef = { "@id": `${site.url}/#person` };
export const websiteRef = { "@id": `${site.url}/#website` };
