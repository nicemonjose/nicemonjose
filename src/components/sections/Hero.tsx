import { EntitySphere } from "@/components/EntitySphere";
import { SplitWords } from "@/components/SplitWords";
import { Counter, TiltStage } from "@/components/Widgets";
import { heroEntities, heroServices, stats } from "@/data/site";
import { Portrait } from "@/components/Portrait";

export function Hero() {
  return (
    <section id="top" className="hero theme-dark" aria-labelledby="hero-title">
      <EntitySphere labels={heroEntities} />
      <div className="hero-aura" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy" data-reveal>
          {/* H1 = name + expertise + location: the most prominent text on the page */}
          <h1 id="hero-title" className="hero-title">
            <span className="hero-name">Nicemon Jose</span>
            <span className="sr-only">: </span>
            <span className="hero-display">
              <SplitWords text="SEO Expert in *Kottayam, Kerala.*" start={2} />
            </span>
          </h1>

          <p className="hero-tagline">
            Found on Search. <em>Featured in AI.</em>
          </p>

          <p className="hero-intro">
            I&rsquo;m Nicemon Jose, an SEO, AEO and GEO specialist based in Kottayam, Kerala,  working as SEO Team Lead at WebCastle Media, Kochi. For
            7+ years I&rsquo;ve helped businesses to rank in Google Search and get cited in
            Google AI Overviews, ChatGPT and Perplexity, across 60+ projects.
          </p>

          <div className="hero-ctas">
            <a href="#work" className="btn btn-light" data-magnetic="0.3" data-cursor="Work">
              <span>Explore my work</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </a>
            <a href="#contact" className="btn btn-ghost" data-magnetic="0.3">
              <span>Let&rsquo;s connect</span>
            </a>
          </div>

          <ul className="hero-services" aria-label="Core SEO services">
            {heroServices.map((s) => (
              <li key={s.slug}><a href={`/services/${s.slug}/`}>{s.label}</a></li>
            ))}
          </ul>
        </div>

        <TiltStage className="hero-visual">
          <div className="orbit orbit-1" aria-hidden="true" />
          <div className="orbit orbit-2" aria-hidden="true" />
          <div className="portrait-frame">
            <Portrait priority name="nicemon-jose-hero" width={900} height={900} sizes="(max-width: 760px) 70vw, 420px" alt="Nicemon Jose, SEO Team Lead and AEO/GEO expert in Kerala, India" />
          </div>
        </TiltStage>
      </div>

      <div className="container">
        <dl className="hero-stats" data-reveal>
          {stats.map((s) => (
            <div key={s.label} className="hero-stat">
              <dt>{s.label}</dt>
              <dd><Counter value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
