import { contact, insights, site } from "@/data/site";
import { getPosts } from "@/lib/blog";
import { pageMeta, breadcrumbLd, JsonLd, personRef, websiteRef } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/Blocks";
import { PostCards } from "@/components/page/PostCards";
import { SplitWords } from "@/components/SplitWords";

const path = "/blog/";
const description =
  "Articles by Nicemon Jose on SEO, AI search (AEO and GEO), semantic SEO and topical authority, written from hands-on client work in India and the GCC.";

export const metadata = pageMeta({ title: "SEO & AI Search Blog", description, path });

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "Blog",
            "@id": `${site.url}${path}#blog`,
            url: `${site.url}${path}`,
            name: "Nicemon Jose: SEO & AI Search Blog",
            description,
            author: personRef,
            publisher: personRef,
            isPartOf: websiteRef,
            inLanguage: "en-IN",
            blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}/`, datePublished: p.date })),
          },
          breadcrumbLd([["Blog", path]]),
        ]}
      />
      <PageHero
        crumbs={[["Blog", path]]}
        eyebrow="Blog"
        title="Notes on search, *AI and authority*"
        lede="Practical writing on SEO, AEO and GEO: what I test, what works for clients, and how search is changing as AI answers take over the results page."
      />

      <section className="blog-list theme-light section-sheet" aria-labelledby="posts-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Latest articles</span>
            <h2 id="posts-title" className="display-lg"><SplitWords text="From the *blog*" /></h2>
          </div>
          {posts.length > 0 ? (
            <PostCards posts={posts} />
          ) : (
            <div className="blog-empty" data-reveal>
              <p className="display-md">The first articles are <em>on their way.</em></p>
              <p>
                In the meantime, here are four short notes on how I approach search today. Want a heads-up when the first
                post goes live? Follow me on LinkedIn.
              </p>
              <a href={contact.linkedin} className="btn btn-line btn-sm" target="_blank" rel="noopener">
                <span>Follow on LinkedIn</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {posts.length === 0 && (
        <section className="blog-notes theme-dark section-sheet" aria-labelledby="notes-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="eyebrow">Short notes</span>
              <h2 id="notes-title" className="display-lg"><SplitWords text="How I think about *search*" /></h2>
            </div>
            <ul className="notes-grid">
              {insights.map((n, i) => (
                <li key={n.title} className="note" data-reveal data-spotlight style={{ "--delay": `${(i % 2) * 80}ms` } as React.CSSProperties}>
                  <span className="svc-tag">{n.tag}</span>
                  <h3>{n.title}</h3>
                  <p className="note-lede">{n.lede}</p>
                  <p>{n.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
