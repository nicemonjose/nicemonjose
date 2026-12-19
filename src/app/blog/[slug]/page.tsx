import { notFound } from "next/navigation";
import { services, site } from "@/data/site";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { pageMeta, breadcrumbLd, JsonLd, personRef, websiteRef } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand } from "@/components/page/Blocks";
import { PostCards } from "@/components/page/PostCards";
import { SplitWords } from "@/components/SplitWords";

type Props = { params: Promise<{ slug: string }> };

// Static export needs at least one page here. Until the first post exists, a hidden
// placeholder is built (as a 404) and then deleted by scripts/postbuild.mjs.
const PLACEHOLDER = "__placeholder";
export function generateStaticParams() {
  const posts = getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: PLACEHOLDER }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMeta({
    title: p.seoTitle ?? p.title,
    description: p.description,
    path: `/blog/${p.slug}/`,
    type: "article",
    publishedTime: p.date,
    modifiedTime: p.updated ?? p.date,
    image: p.cover ? { url: `${p.cover}-1200.jpg`, alt: p.coverAlt ?? p.title } : undefined,
  });
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const service = services.find((s) => s.slug === p.service);
  const more = getPosts().filter((o) => o.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "BlogPosting",
            "@id": `${site.url}${path}#article`,
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
            author: personRef,
            publisher: personRef,
            image: `${site.url}${p.cover ? `${p.cover}-1200.jpg` : "/images/nicemon-jose-og.jpg"}`,
            mainEntityOfPage: `${site.url}${path}`,
            isPartOf: { "@id": `${site.url}/blog/#blog` },
            articleSection: p.category,
            inLanguage: "en-IN",
          },
          { "@type": "WebPage", "@id": `${site.url}${path}`, url: `${site.url}${path}`, name: p.title, isPartOf: websiteRef },
          breadcrumbLd([["Blog", "/blog/"], [p.title, path]]),
        ]}
      />
      <PageHero
        crumbs={[["Blog", "/blog/"], [p.title, path]]}
        eyebrow={p.category}
        title={p.title}
        lede={p.description}
        meta={
          <p className="post-byline">
            By <a href="/about/">{site.name}</a> · <time dateTime={p.date}>{formatDate(p.date)}</time>
            {p.updated && <> · Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></>} · {p.readMinutes} min read
          </p>
        }
      />

      <article className="post theme-light section-sheet">
        {p.cover && (
          <div className="container">
            <figure className="post-cover">
              <picture>
                <source type="image/webp" srcSet={`${p.cover}-720.webp 720w, ${p.cover}-1200.webp 1200w`} sizes="(max-width: 1260px) 92vw, 1160px" />
                <img src={`${p.cover}-1200.jpg`} alt={p.coverAlt ?? p.title} width={1200} height={630} fetchPriority="high" decoding="async" />
              </picture>
            </figure>
          </div>
        )}
        <div className="container post-wrap">
          <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
          <aside className="post-aside">
            <div className="post-author">
              <p className="eyebrow">Written by</p>
              <p className="post-author-name">{site.name}</p>
              <p>SEO Team Lead at WebCastle Media, Kochi. 7+ years in SEO, AEO and GEO.</p>
              <a href="/about/" className="link-arrow">About me <span aria-hidden="true">→</span></a>
            </div>
            {service && (
              <a href={`/services/${service.slug}/`} className="post-service" data-spotlight>
                <span className="eyebrow">Related service</span>
                <span className="post-service-title">{service.title}</span>
                <span className="svc-more">View service <span aria-hidden="true">→</span></span>
              </a>
            )}
          </aside>
        </div>
      </article>

      {more.length > 0 && (
        <section className="related-posts theme-dark section-sheet" aria-labelledby="more-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="eyebrow">Keep reading</span>
              <h2 id="more-title" className="display-lg"><SplitWords text="More from the *blog*" /></h2>
            </div>
            <PostCards posts={more} />
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
