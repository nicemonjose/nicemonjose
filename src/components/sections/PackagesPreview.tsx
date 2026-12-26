import { packages } from "@/data/packages";
import { SplitWords } from "@/components/SplitWords";

/** Home page: the three packages with four points each, linking to /packages/. */
export function PackagesPreview({ eyebrow = "06 — Packages" }: { eyebrow?: string }) {
  return (
    <section id="packages" className="pkg-section theme-light section-sheet" aria-labelledby="packages-title">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="packages-title" className="display-lg"><SplitWords text="SEO, AEO & GEO *packages*" /></h2>
          </div>
          <p className="section-sub">Monthly packages that help your business get discovered on Google, AI search engines and answer platforms.</p>
        </div>

        <ol className="pkg-grid">
          {packages.map((p, i) => (
            <li
              key={p.id}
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
              <p className="pkg-price">
                <strong>₹{p.price.toLocaleString("en-IN")}</strong>
                <span>/ month</span>
              </p>
              <ul className="pkg-items">
                {p.homePoints.map((it) => (
                  <li key={it}>
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <a href={`/packages/#${p.id}`} className={`btn ${p.featured ? "btn-ember" : "btn-line"} pkg-cta`} data-magnetic="0.25">
                <span>View {p.name} package</span>
              </a>
            </li>
          ))}
        </ol>
        <a href="/packages/" className="link-arrow" data-reveal>
          Compare all packages <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
