import { toolGroups, industries } from "@/data/site";
import { SplitWords } from "@/components/SplitWords";

export function Toolkit({ eyebrow = "05 — Toolkit" }: { eyebrow?: string }) {
  return (
    <section id="toolkit" className="toolkit theme-dark section-sheet" aria-labelledby="toolkit-title">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="toolkit-title" className="display-lg">
              <SplitWords text="Tools and *platforms*" />
            </h2>
          </div>
          <p className="section-sub">The stack behind the audits, the research and the reporting, plus an AI workflow that keeps pace with search.</p>
        </div>

        <div className="tool-grid">
          {toolGroups.map((g, i) => (
            <article key={g.group} className="tool-card" data-spotlight data-reveal style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}>
              <header>
                <span className="tool-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{g.group}</h3>
              </header>
              <ul>
                {g.tools.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="cred-wrap">
          <h3 className="eyebrow" data-reveal>Industries</h3>
          <ul className="industry-row" aria-label="Industries" data-reveal>
            {industries.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
