import type { Metadata } from "next";
import { preload } from "react-dom";
import { site } from "@/data/site";
import { jsonLd } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { Clients } from "@/components/sections/Clients";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Work } from "@/components/sections/Work";
import { Journey } from "@/components/sections/Journey";
import { Toolkit } from "@/components/sections/Toolkit";
import { PackagesPreview } from "@/components/sections/PackagesPreview";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { HomeFaq } from "@/components/sections/HomeFaq";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    title: site.ogTitle,
    description: site.ogDescription,
    firstName: "Nicemon",
    lastName: "Jose",
    images: [{ url: "/images/nicemon-jose-og.jpg", width: 1200, height: 630, alt: "Nicemon Jose, SEO, AEO and GEO expert in Kerala" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@itsnicemonjose",
    title: site.ogTitle,
    description: site.ogDescription,
    images: ["/images/nicemon-jose-og.jpg"],
  },
};

export default function Home() {
  // Hero portrait is the LCP element: fetch it before the CSS finishes.
  preload("/images/nicemon-jose-hero-720.avif", { as: "image", type: "image/avif", fetchPriority: "high" });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Clients />
      <About />
      <Expertise />
      <Work />
      <Journey />
      <Toolkit />
      <PackagesPreview />
      <LatestPosts />
      <HomeFaq />
      <Contact />
    </>
  );
}
