import { notFound } from "next/navigation";
import { caseStudies, services, site } from "@/data/site";
import { serviceDetails } from "@/data/pages";
import { getPosts } from "@/lib/blog";
import { pageMeta, breadcrumbLd, JsonLd, personRef, websiteRef } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand, Ctas, FaqBlock } from "@/components/page/Blocks";
import { PostCards } from "@/components/page/PostCards";
import { SplitWords } from "@/components/SplitWords";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

const find = (slug: string) => services.find((s) => s.slug === slug);

function describe(s: (typeof services)[number]) {
  // The service summary plus a short byline: unique per page and under ~160 characters.
  return `${s.text} By Nicemon Jose, SEO expert in Kerala.`;
}

export async function generateMetadata({ params }: Props) {
  const s = find((await params).slug);
  if (!s) return {};
  return pageMeta({ title: `${s.title} Services in Kerala`, description: describe(s), path: `/services/${s.slug}/` });
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ServicePage({ params }: Props) {
  const s = find((await params).slug);
  if (!s) notFound();
  const d = serviceDetails[s.slug];
  const path = `/services/${s.slug}/`;
  const index = services.indexOf(s);
  const others = services.filter((o) => o.slug !== s.slug);
  const posts = getPosts().filter((p) => p.service === s.slug).slice(0, 3);
  const proof = (d.proof ?? []).map((id) => caseStudies.find((c) => c.id === id)).filter(Boolean) as typeof caseStudies;

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "Service",
            "@id": `${site.url}${path}#service`,
            name: s.title,
            serviceType: s.title,
            description: s.text,
            audience: { "@type": "Audience", audienceType: d.audience },
            url: `${site.url}${path}`,
            provider: personRef,
            areaServed: [
              { "@type": "Country", name: "India" },
              { "@type": "Country", name: "United Arab Emirates" },
              { "@type": "Country", name: "Qatar" },
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${s.title} services`,
              itemListElement: s.points.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p } })),
            },
          },
          {
            "@type": "WebPage",
            "@id": `${site.url}${path}#webpage`,
            url: `${site.url}${path}`,
            name: `${s.title} Services`,
            isPartOf: websiteRef,
            about: { "@id": `${site.url}${path}#service` },
            inLanguage: "en-IN",
          },
          breadcrumbLd([["Services", "/services/"], [s.title, path]]),
        ]}
      />

      <PageHero
        crumbs={[["Services", "/services/"], [s.title, path]]}
        eyebrow={`Service ${pad(index + 1)} · ${s.tag}`}
        title={`${s.title} *Services*`}
        lede={s.text}
        meta={<p className="page-audience"><span>Who it&rsquo;s for</span>{d.audience}</p>}
      >
        <Ctas light />
      </PageHero>

      {/* 1. The scope */}
      <section className="included theme-light section-sheet" aria-labelledby="included-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div>
              <span className="eyebrow">What&rsquo;s included</span>
              <h2 id="included-title" className="display-lg">
                <SplitWords text={`What ${s.title} *covers*`} />
              </h2>
            </div>
            <p className="section-sub">
              The core work in every {s.title} engagement, scoped to your website, market and goals.
            </p>
          </div>
          <ol className="included-grid">
            {s.points.map((p, i) => (
              <li key={p} className="included-item" data-reveal data-spotlight style={{ "--delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
                <span className="included-n">{pad(i + 1)}</span>
                <h3>{p}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. Symptoms: why someone lands on this page */}
      <section className="signs theme-dark section-sheet" aria-labelledby="signs-title">
        <div className="container signs-grid">
          <div className="signs-head" data-reveal>
            <span className="eyebrow">Signs you need it</span>
            <h2 id="signs-title" className="display-lg">
              <SplitWords text="Sound *familiar?*" />
            </h2>
            <p className="section-sub">If two or more of these describe your site, this is the place to start.</p>
          </div>
          <ul className="signs-list">
            {d.signs.map((x, i) => (
              <li key={x} data-reveal data-spotlight style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}>
                <span className="signs-mark" aria-hidden="true" />
                <p>{x}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Service-specific method (not the generic six steps on the home page) */}
      <section className="svc-approach theme-light section-sheet" aria-labelledby="approach-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div>
              <span className="eyebrow">How I approach it</span>
              <h2 id="approach-title" className="display-lg">
                <SplitWords text={`${s.title}, *step by step*`} />
              </h2>
            </div>
            <p className="section-sub">Four stages, in this order, for every {s.title} project.</p>
          </div>
          <ol className="approach-grid">
            {d.approach.map((st, i) => (
              <li key={st.title} className="approach-step" data-reveal style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
                <span className="approach-n" aria-hidden="true">{pad(i + 1)}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Outputs, tools and (where it exists) proof */}
      <section className="deliver theme-dark section-sheet" aria-labelledby="deliver-title">
        <div className="container deliver-grid">
          <div data-reveal>
            <span className="eyebrow">What you get</span>
            <h2 id="deliver-title" className="display-lg">
              <SplitWords text="Deliverables you can *act on*" />
            </h2>
            <ul className="deliver-list">
              {d.deliverables.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <aside className="deliver-side" data-reveal style={{ "--delay": "120ms" } as React.CSSProperties}>
            <h3 className="eyebrow">Tools for this work</h3>
            <ul className="deliver-tools">
              {d.tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {proof.length > 0 && (
              <>
                <h3 className="eyebrow">Seen in practice</h3>
                <ul className="deliver-proof">
                  {proof.map((c) => (
                    <li key={c.id}>
                      <a href={`/#${c.id}`} data-cursor="Open">
                        <strong>{c.metric}</strong>
                        <span>{c.metricLabel}<em>{c.sector} · {c.market}</em></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="related-posts theme-light section-sheet" aria-labelledby="posts-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="eyebrow">From the blog</span>
              <h2 id="posts-title" className="display-lg"><SplitWords text={`Reading on *${s.title}*`} /></h2>
            </div>
            <PostCards posts={posts} />
          </div>
        </section>
      )}

      <FaqBlock items={d.faqs} title={`${s.title} *questions*`} />

      <nav className="svc-mini theme-dark section-sheet" aria-labelledby="more-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <h2 id="more-title" className="display-md"><SplitWords text="Other *services*" /></h2>
            <a href="/services/" className="link-arrow">All services <span aria-hidden="true">→</span></a>
          </div>
          <ul className="svc-mini-list" data-reveal>
            {others.map((o) => (
              <li key={o.slug}>
                <a href={`/services/${o.slug}/`} data-cursor="Open">
                  <span className="svc-mini-n">{pad(services.indexOf(o) + 1)}</span>
                  {o.title}
                  <span className="svc-mini-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CtaBand title={`Talk about *${s.title}* for your site`} />
    </>
  );
}
