import { SplitWords } from "@/components/SplitWords";
import { Portrait } from "@/components/Portrait";
import { about, skills } from "@/data/site";

/** `more` adds a link to the full About page (used on the home page). */
export function About({ eyebrow = "01 — About", more = true }: { eyebrow?: string; more?: boolean }) {
  return (
    <section id="about" className="about theme-light section-sheet" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="about-title" className="display-lg">
            <SplitWords text="Who is *Nicemon Jose?*" />
          </h2>
        </div>

        <div className="about-grid">
          <figure className="about-portrait" data-reveal>
            <div className="about-portrait-img" data-cursor="Hello">
              <Portrait name="nicemon-jose-about" width={900} height={1125} sizes="(max-width: 760px) 90vw, 400px" alt="Portrait of Nicemon Jose, SEO expert based in Kottayam, Kerala" />
            </div>
            <figcaption>
              <span>SEO Team Lead · WebCastle Media</span>
              <span>Kottayam, Kerala</span>
            </figcaption>
          </figure>

          <div className="about-body">
            <p className="about-lead" data-reveal>
              Search is no longer ten blue links. It&rsquo;s an answer, a summary, a citation. I make sure the businesses I
              work with are <em>in</em> that answer.
            </p>
            {about.paragraphs.map((p, i) => (
              <p key={i} data-reveal style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}>{p}</p>
            ))}

            <ul className="tag-row" aria-label="Core skills" data-reveal>
              {skills.map((s) => <li key={s}>{s}</li>)}
            </ul>
            {more && (
              <a href="/about/" className="link-arrow" data-reveal>
                More about my background <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </div>

        <div className="principles">
          <h3 className="eyebrow" data-reveal>How I think about search</h3>
          <ol className="principle-list">
            {about.principles.map((p, i) => (
              <li key={p.k} className="principle" data-reveal style={{ "--delay": `${i * 100}ms` } as React.CSSProperties}>
                <span className="principle-k">{p.k}</span>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
