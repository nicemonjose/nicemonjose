import { services, site } from "@/data/site";
import { engagements, servicesFaqs } from "@/data/pages";
import { pageMeta, breadcrumbLd, JsonLd, personRef, websiteRef } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand, Ctas, FaqBlock, ServiceCards } from "@/components/page/Blocks";
import { ServiceFinder } from "@/components/page/ServiceFinder";
import { SplitWords } from "@/components/SplitWords";

const path = "/services/";
const description =
  "SEO and AI search services in Kerala by Nicemon Jose: technical, on-page and off-page SEO, content strategy, AEO and GEO, local, ecommerce and Google Ads.";

export const metadata = pageMeta({ title: "SEO, AI Search & Digital Growth Services in Kerala", description, path });

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "CollectionPage",
            "@id": `${site.url}${path}#webpage`,
            url: `${site.url}${path}`,
            name: "SEO, AI Search & Digital Growth Services",
            description,
            isPartOf: websiteRef,
            about: personRef,
            inLanguage: "en-IN",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: services.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: s.title,
                url: `${site.url}/services/${s.slug}/`,
              })),
            },
          },
          breadcrumbLd([["Services", path]]),
        ]}
      />
      <PageHero
        crumbs={[["Services", path]]}
        eyebrow="Services"
        title="SEO, AI Search & *Digital Growth Services*"
        lede="From technical foundations to AI-powered discovery, I build search strategies that strengthen visibility, authority and measurable business growth."
      >
        <Ctas light />
      </PageHero>

      <section className="svc-section theme-light section-sheet" aria-labelledby="svc-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div>
              <span className="eyebrow">What I do</span>
              <h2 id="svc-title" className="display-lg"><SplitWords text="Nine services, *one search strategy*" /></h2>
            </div>
            <p className="section-sub">
              Each service works on its own, and they work best together: a sound technical base, content that answers
              real questions, and the authority signals Google and AI tools look for.
            </p>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section className="finder-section theme-dark section-sheet" aria-labelledby="finder-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div>
              <span className="eyebrow">Not sure where to start?</span>
              <h2 id="finder-title" className="display-lg"><SplitWords text="Pick the problem, *find the service*" /></h2>
            </div>
            <p className="section-sub">Choose the sentence closest to what you&rsquo;d say about your website.</p>
          </div>
          <div data-reveal><ServiceFinder /></div>
        </div>
      </section>

      <section className="engage theme-light section-sheet" aria-labelledby="engage-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div>
              <span className="eyebrow">Working together</span>
              <h2 id="engage-title" className="display-lg"><SplitWords text="Three ways to *work together*" /></h2>
            </div>
            <p className="section-sub">Most clients start with an audit, then choose a focused project or ongoing monthly work.</p>
          </div>
          <ol className="engage-grid">
            {engagements.map((e, i) => (
              <li key={e.title} className="engage-card" data-reveal data-spotlight style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
                <span className="engage-k">{String(i + 1).padStart(2, "0")} · {e.k}</span>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>
          <p className="pkg-link" data-reveal>
            Looking for monthly SEO with fixed deliverables? <a href="/packages/" className="link-arrow">See SEO packages and prices <span aria-hidden="true">&rarr;</span></a>
          </p>
        </div>
      </section>

      <FaqBlock items={servicesFaqs} title="Choosing a *service*" />
      <CtaBand />
    </>
  );
}
