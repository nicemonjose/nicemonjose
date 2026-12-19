import { SplitWords } from "@/components/SplitWords";

/**
 * Dark page header for inner pages: breadcrumbs, H1 (with *accent* words), intro and optional actions.
 * Reveals on load with CSS, like the home hero, so the H1 never waits for JavaScript.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lede,
  children,
  meta,
}: {
  /** [label, href] pairs after Home; the last one is the current page (no link). */
  crumbs: [string, string][];
  eyebrow?: string;
  title: string;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  meta?: React.ReactNode;
}) {
  return (
    <section id="top" className="page-hero theme-dark" aria-labelledby="page-title">
      <div className="hero-aura" aria-hidden="true" />
      <div className="page-hero-grid" aria-hidden="true" />
      <div className="container page-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb" data-reveal>
          <ol>
            <li><a href="/">Home</a></li>
            {crumbs.map(([label, href], i) => (
              <li key={href}>
                {i === crumbs.length - 1 ? <span aria-current="page">{label}</span> : <a href={href}>{label}</a>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow" data-reveal>{eyebrow}</p>}
        {/* Long titles (e.g. blog posts) get a smaller, wider headline so they don't run to 6+ lines */}
        <h1 id="page-title" className={`page-title${title.replace(/\*/g, "").length > 60 ? " is-long" : ""}`} data-reveal>
          <SplitWords text={title} />
        </h1>
        {lede && <p className="page-lede" data-reveal>{lede}</p>}
        {meta && <div className="page-meta" data-reveal>{meta}</div>}
        {children && <div className="page-actions" data-reveal>{children}</div>}
      </div>
    </section>
  );
}
