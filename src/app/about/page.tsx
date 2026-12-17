import { credentials, site } from "@/data/site";
import { aboutChapters, aboutRole, aboutWorking } from "@/data/pages";
import { pageMeta, breadcrumbLd, JsonLd, personRef, websiteRef } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";
import { CtaBand, Ctas } from "@/components/page/Blocks";
import { Portrait } from "@/components/Portrait";
import { SplitWords } from "@/components/SplitWords";

const path = "/about/";
const description =
  "Nicemon Jose is SEO Team Lead at WebCastle Media, Kochi, with 7+ years in SEO, 60+ projects and a focus on AI search (AEO and GEO) in India and the GCC.";

export const metadata = pageMeta({ title: "About: SEO, AEO & GEO Specialist in Kerala", description, path });

const facts = [
  { k: "Role", v: "SEO Team Lead, WebCastle Media" },
  { k: "Based in", v: "Kottayam, Kerala" },
  { k: "In SEO since", v: "2019" },
  { k: "Markets", v: "India, UAE, Qatar" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "AboutPage",
            "@id": `${site.url}${path}#webpage`,
            url: `${site.url}${path}`,
            name: "About Nicemon Jose",
            description,
            isPartOf: websiteRef,
            mainEntity: personRef,
            about: personRef,
            inLanguage: "en-IN",
          },
          breadcrumbLd([["About", path]]),
        ]}
      />

      <PageHero
        crumbs={[["About", path]]}
        eyebrow="About"
        title="SEO strategist, team lead and *AI search specialist*"
        lede="I'm Nicemon Jose, the SEO Team Lead at WebCastle Media in Kochi. For 7+ years I've helped businesses in India, the UAE and Qatar rank in Google and get cited in AI answers."
        meta={
          <dl className="page-facts">
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <Ctas light />
      </PageHero>

      {/* Background + credentials (moved here from the home page) */}
      <section className="about-bg theme-light section-sheet" aria-labelledby="bg-title">
        <div className="container bg-grid">
          <figure className="bg-portrait" data-reveal>
            <div className="bg-portrait-img" data-cursor="Hello">
              <Portrait name="nicemon-jose-about" width={900} height={1125} sizes="(max-width: 760px) 90vw, 420px" alt="Nicemon Jose, SEO Team Lead at WebCastle Media" />
            </div>
          </figure>
          <div className="bg-body">
            <span className="eyebrow" data-reveal>Background</span>
            <h2 id="bg-title" className="display-lg" data-reveal>
              <SplitWords text="From electronics to *search*" />
            </h2>
            <p className="bg-lead" data-reveal>
              I studied electronics, then found my way into marketing through social media in 2017. Two years later I
              moved into SEO, and I&rsquo;ve worked in search ever since.
            </p>
            <p data-reveal>
              Today I lead the SEO team at WebCastle Media in Kochi. Much of my recent work is on AI search: getting
              brands named in Google AI Overviews and ChatGPT answers as well as ranked on Google.
            </p>
            <dl className="bg-creds">
              {credentials.map((c, i) => (
                <div key={c.kind} data-reveal style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}>
                  <dt>{c.kind}</dt>
                  <dd><strong>{c.title}</strong><span>{c.note}</span></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Career as chapters (the home page no longer carries the timeline) */}
      <section id="career" className="chapters theme-dark section-sheet" aria-labelledby="career-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div>
              <span className="eyebrow">Career</span>
              <h2 id="career-title" className="display-lg"><SplitWords text="Five roles, *one direction*" /></h2>
            </div>
            <p className="section-sub">From social media in Calicut to leading an agency SEO team in Kochi.</p>
          </div>
          <ol className="chapter-list">
            {aboutChapters.map((c) => (
              <li key={c.year + c.title} className={`chapter${c.current ? " is-current" : ""}`} data-reveal>
                <p className="chapter-year" aria-hidden="true">{c.year}</p>
                <div className="chapter-body">
                  <p className="chapter-meta">{c.dates} · {c.place}{c.current && <span className="now">Now</span>}</p>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <p className="chapter-role">{c.role}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The role today + how projects run */}
      <section className="role theme-light section-sheet" aria-labelledby="role-title">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div>
              <span className="eyebrow">The job today</span>
              <h2 id="role-title" className="display-lg"><SplitWords text="What leading an SEO team *involves*" /></h2>
            </div>
            <p className="section-sub">Four parts of the role at WebCastle Media, and the work each one covers.</p>
          </div>
          <ul className="role-grid">
            {aboutRole.map((r, i) => (
              <li key={r.title} className="role-card" data-reveal data-spotlight style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}>
                <span className="role-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>

          <div className="working">
            <h3 className="eyebrow" data-reveal>Working with me</h3>
            <dl className="working-grid">
              {aboutWorking.map((w, i) => (
                <div key={w.k} data-reveal style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}>
                  <dt>{w.k}</dt>
                  <dd>{w.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CtaBand title="Let's work on *your search*" />
    </>
  );
}
