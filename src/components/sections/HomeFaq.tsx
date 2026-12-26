import { faqs } from "@/data/site";

/** Home page FAQ. Questions come from `faqs` in src/data/site.ts. */
export function HomeFaq() {
  return (
    <section className="page-faq theme-light section-sheet" aria-labelledby="faq-title">
      <div id="faq" className="container faq">
        <div className="faq-head" data-reveal>
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="display-md">Frequently asked questions about <em>SEO, AEO and GEO</em></h2>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.q} className="faq-item" data-reveal open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-a"><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
