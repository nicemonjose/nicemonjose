import { insights, faqs } from "@/data/site";
import { SplitWords } from "@/components/SplitWords";

export function Insights({ eyebrow = "06 — Insights" }: { eyebrow?: string }) {
  return (
    <section id="insights" className="insights theme-light section-sheet" aria-labelledby="insights-title">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="insights-title" className="display-lg">
              <SplitWords text="Notes on *search in the AI era*" />
            </h2>
          </div>
          <p className="section-sub">Short, practical thinking on SEO, AEO and GEO, written for business owners and marketing teams.</p>
        </div>

        <div className="insight-grid">
          {insights.map((n, i) => (
            <article key={n.title} className={`insight insight-${i}`} data-reveal data-spotlight style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
              <span className="insight-tag">{n.tag}</span>
              <h3>{n.title}</h3>
              <p className="insight-lede">{n.lede}</p>
              <p className="insight-body">{n.body}</p>
              <span className="insight-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>
        <a href="/blog/" className="link-arrow insights-more" data-reveal>
          Read the blog <span aria-hidden="true">→</span>
        </a>

        <div id="faq" className="faq">
          <div className="faq-head" data-reveal>
            <span className="eyebrow">FAQ</span>
            <h2 className="display-md">Frequently asked questions about <em>SEO, AEO and GEO</em></h2>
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
      </div>
    </section>
  );
}
