import { contact, site } from "@/data/site";
import { packages, packageCompare, packageFaqs, unlimitedNote } from "@/data/packages";
import { pageMeta, breadcrumbLd, JsonLd, personRef, websiteRef } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand, FaqBlock } from "@/components/page/Blocks";
import { SplitWords } from "@/components/SplitWords";

const path = "/packages/";
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const priceList = packages.map((p) => `${p.name} ${rupees(p.price)}`);
const description = `Monthly SEO, AEO and GEO packages by Nicemon Jose: ${priceList[0]}, ${priceList[1]} and ${priceList[2]} a month. Compare what each one includes.`;

export const metadata = pageMeta({ title: "SEO, AEO & GEO Packages in Kerala", description, path });

const enquire = (name: string) =>
  `${contact.whatsapp}?text=${encodeURIComponent(`Hi Nicemon, I'm interested in the ${name} SEO package.`)}`;

const Tick = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
);
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

/** Turns a trailing * into a link to the note under the comparison table. */
function Noted({ text }: { text: string }) {
  if (!text.endsWith("*")) return <>{text}</>;
  return <>{text.slice(0, -1)}<a href="#unlimited-note" className="pkg-star" aria-label="See note on unlimited page optimisation">*</a></>;
}

function Cell({ v }: { v: string }) {
  if (v === "yes") return <><Tick /><span className="sr-only">Included</span></>;
  if (v === "") return <><span className="pkg-dash" aria-hidden="true" /><span className="sr-only">Not included</span></>;
  return <Noted text={v} />;
}

export default function PackagesPage() {
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "WebPage",
            "@id": `${site.url}${path}#webpage`,
            url: `${site.url}${path}`,
            name: "SEO, AEO & GEO Packages",
            description,
            isPartOf: websiteRef,
            about: personRef,
            inLanguage: "en-IN",
            mainEntity: { "@id": `${site.url}${path}#service` },
          },
          {
            "@type": "Service",
            "@id": `${site.url}${path}#service`,
            name: "Monthly SEO, AEO and GEO packages",
            serviceType: "Search engine optimisation",
            provider: personRef,
            areaServed: ["India", "United Arab Emirates", "Qatar"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "SEO, AEO & GEO packages",
              itemListElement: packages.map((p) => ({
                "@type": "Offer",
                name: `${p.name} package`,
                description: p.forWho,
                url: `${site.url}${path}#${p.id}`,
                priceCurrency: "INR",
                price: p.price,
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price: p.price,
                  priceCurrency: "INR",
                  unitText: "MONTH",
                  referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
                },
              })),
            },
          },
          breadcrumbLd([["Packages", path]]),
        ]}
      />

      <PageHero
        crumbs={[["Packages", path]]}
        eyebrow="Monthly packages"
        title="SEO, AEO & GEO *packages*"
        lede="Grow your online visibility with an integrated search optimisation strategy. These packages combine traditional SEO, Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) to help your business get discovered across Google, AI-powered search engines and answer platforms."
        meta={
          <ul className="page-quick">
            <li><span>Starts at</span>{rupees(packages[0].price)} a month</li>
            <li><span>Billing</span>Monthly</li>
            <li><span>Recommended start</span>3 months</li>
          </ul>
        }
      >
        <a href="#plans" className="btn btn-light" data-magnetic="0.3"><span>See the packages</span><Arrow /></a>
        <a href={contact.whatsappAudit} className="btn btn-ghost" target="_blank" rel="noopener" data-magnetic="0.3" data-cursor="Chat">
          <span>Free SEO audit on WhatsApp</span>
        </a>
      </PageHero>

      <section id="plans" className="pkg-section theme-light section-sheet" aria-labelledby="plans-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div>
              <span className="eyebrow">Three packages</span>
              <h2 id="plans-title" className="display-lg"><SplitWords text="Choose your *package*" /></h2>
            </div>
            <p className="section-sub">Open any heading inside a package to see exactly what&rsquo;s included.</p>
          </div>

          <ol className="pkg-grid">
            {packages.map((p, i) => (
              <li
                key={p.id}
                id={p.id}
                className={`pkg-card${p.featured ? " is-featured" : ""}`}
                data-reveal
                data-spotlight
                style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
              >
                <div className="pkg-top">
                  <span className="pkg-k">{String(i + 1).padStart(2, "0")}{p.stage && ` · ${p.stage}`}</span>
                  {p.featured && <span className="pkg-badge">Most popular</span>}
                </div>
                <h3 className="pkg-name">{p.name}</h3>
                <p className="pkg-tagline">{p.tagline}</p>
                <p className="pkg-for">{p.forWho}</p>
                <p className="pkg-price">
                  <strong>{rupees(p.price)}</strong>
                  <span>/ month</span>
                </p>
                <dl className="pkg-limits">
                  {p.limits.map((l) => (
                    <div key={l.label}>
                      <dt>{l.label}</dt>
                      <dd><Noted text={l.value} /></dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={enquire(p.name)}
                  className={`btn ${p.featured ? "btn-ember" : "btn-line"} pkg-cta`}
                  target="_blank"
                  rel="noopener"
                  data-magnetic="0.25"
                  data-cursor="Chat"
                >
                  <span>Enquire about {p.name}</span>
                  <Arrow />
                </a>
                <div className="pkg-groups">
                  {p.groups.map((g) => (
                    <details key={g.title} className="pkg-group-item">
                      <summary>
                        <h4>{g.title}</h4>
                        <span className="pkg-plus" aria-hidden="true" />
                      </summary>
                      <ul className="pkg-items">
                        {g.items.map((it) => (
                          <li key={it}><Tick /><span><Noted text={it} /></span></li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pkg-compare theme-dark section-sheet" aria-labelledby="compare-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Side by side</span>
            <h2 id="compare-title" className="display-lg"><SplitWords text="Package *comparison*" /></h2>
          </div>
          <div className="pkg-table-wrap" data-reveal tabIndex={0} role="region" aria-labelledby="compare-title">
            <table className="pkg-table">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Feature</span></th>
                  {packages.map((p) => (
                    <th scope="col" key={p.id} className={p.featured ? "is-featured" : undefined}>
                      <span className="pkg-th-name">{p.name}</span>
                      <span className="pkg-th-price">{rupees(p.price)}/month</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {packageCompare.map(([feature, ...vals]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    {vals.map((v, i) => (
                      <td key={i} className={packages[i]?.featured ? "is-featured" : undefined}><Cell v={v} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p id="unlimited-note" className="pkg-note">* {unlimitedNote}</p>
        </div>
      </section>

      <FaqBlock items={packageFaqs} title="Terms and *conditions*" eyebrow="Good to know" />
      <CtaBand title="Not sure which *package fits?*" text="Send your website on WhatsApp for a free audit, and I'll recommend the package that suits your goals." />
    </>
  );
}
