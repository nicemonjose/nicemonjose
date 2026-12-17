import { clients } from "@/data/site";

/** Two counter-scrolling rows of client names. The real list is rendered once for
 * screen readers and crawlers; the visual duplicates are aria-hidden. */
export function Clients() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];
  return (
    <section className="clients theme-dark" aria-labelledby="clients-title">
      <div className="container clients-head">
        <h2 id="clients-title" className="eyebrow">Brands I&rsquo;ve worked with</h2>
        <p className="clients-note">Hospitality · BFSI · Real estate · E-commerce · Automotive · Telecom</p>
      </div>
      <ul className="sr-only">
        {clients.map((c) => <li key={c}>{c}</li>)}
      </ul>
      <div className="marquee" aria-hidden="true">
        {rows.map((row, ri) => (
          <div key={ri} className={`marquee-row${ri ? " reverse" : ""}`}>
            {[0, 1].map((k) => (
              <div className="marquee-track" key={k}>
                {row.map((c) => (
                  <span key={c} className="marquee-item">{c}<i>✦</i></span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
