"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SplitWords } from "@/components/SplitWords";
import { services, engines } from "@/data/site";

export function Expertise() {
  const [open, setOpen] = useState(0);

  return (
    <section id="expertise" className="expertise theme-dark section-sheet" aria-labelledby="expertise-title">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">02 — Expertise</span>
            <h2 id="expertise-title" className="display-lg">
              <SplitWords text="SEO, AI Search & *Digital Growth Services*" />
            </h2>
          </div>
          <p className="section-sub">
            From technical foundations to AI-powered discovery, I build search strategies that strengthen visibility,
            authority and measurable business growth.
          </p>
        </div>

        <ol className="service-list">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <li
                key={s.slug}
                className={`service${isOpen ? " is-open" : ""}`}
                onMouseEnter={() => setOpen(i)}
                data-reveal
                style={{ "--delay": `${i * 60}ms` } as React.CSSProperties}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`svc-${s.slug}`}
                    onClick={() => setOpen(i)}
                    onFocus={() => setOpen(i)}
                  >
                    <span className="service-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="service-title">{s.title}</span>
                    <span className="service-tag">{s.tag}</span>
                    <span className="service-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="service-body" id={`svc-${s.slug}`}>
                  <div>
                    <div className="service-detail">
                      <p>{s.text}</p>
                      <ul className="service-points">
                        {s.points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                      <a href={`/services/${s.slug}/`} className="link-arrow" tabIndex={isOpen ? 0 : -1}>
                        Explore {s.title} <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <a href="/services/" className="link-arrow services-more" data-reveal>
          View all services <span aria-hidden="true">→</span>
        </a>

        <Engines />
      </div>
    </section>
  );
}

/** SEO vs AEO vs GEO comparison. Also used on the AI Search Optimisation service page. */
export function Engines() {
  const [engine, setEngine] = useState(0);
  const e = engines[engine];
  return (
        <div className="engines" id="seo-aeo-geo">
          <div className="engines-intro" data-reveal>
            <span className="eyebrow">The three engines</span>
            <h3 className="display-md">SEO vs AEO vs GEO: <em>what&rsquo;s the difference?</em></h3>
            <p>
              SEO gets a page ranked. AEO gets it chosen as the direct answer. GEO gets the brand named and cited inside
              AI-generated responses. All three rest on the same base: a crawlable site, clear content and an entity
              search engines can identify.
            </p>
          </div>

          <div className="engines-ui" data-reveal>
            <div className="engine-rings" aria-hidden="true">
              {engines.map((en, i) => (
                <button
                  key={en.id}
                  tabIndex={-1}
                  className={`ring ring-${i}${engine === i ? " is-active" : ""}`}
                  onClick={() => setEngine(i)}
                  data-cursor={en.name}
                >
                  <span>{en.name}</span>
                </button>
              ))}
            </div>

            <div className="engine-panel">
              <div className="engine-tabs" role="tablist" aria-label="Compare SEO, AEO and GEO">
                {engines.map((en, i) => (
                  <button
                    key={en.id}
                    role="tab"
                    id={`tab-${en.id}`}
                    aria-selected={engine === i}
                    aria-controls={`panel-${en.id}`}
                    tabIndex={engine === i ? 0 : -1}
                    onClick={() => setEngine(i)}
                    onKeyDown={(ev) => {
                      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
                        const n = (engine + (ev.key === "ArrowRight" ? 1 : 2)) % 3;
                        setEngine(n);
                        document.getElementById(`tab-${engines[n].id}`)?.focus();
                      }
                    }}
                  >
                    {engine === i && <motion.span layoutId="engine-pill" className="engine-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    <span>{en.name}</span>
                  </button>
                ))}
              </div>

              {/* All panels stay in the DOM so the comparison is fully indexable */}
              {engines.map((en, i) => (
                <div
                  key={en.id}
                  role="tabpanel"
                  id={`panel-${en.id}`}
                  aria-labelledby={`tab-${en.id}`}
                  hidden={engine !== i}
                  className="engine-content"
                >
                  <AnimatePresence mode="wait">
                    {engine === i && (
                      <motion.dl
                        key={en.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div><dt>Full name</dt><dd className="engine-full">{en.full}</dd></div>
                        <div><dt>Goal</dt><dd>{en.goal}</dd></div>
                        <div><dt>Where it shows</dt><dd>{en.where}</dd></div>
                        <div><dt>Main levers</dt><dd>{en.levers}</dd></div>
                        <div><dt>Measured by</dt><dd>{en.measured}</dd></div>
                      </motion.dl>
                    )}
                  </AnimatePresence>
                  {engine !== i && (
                    <dl>
                      <div><dt>Full name</dt><dd>{en.full}</dd></div>
                      <div><dt>Goal</dt><dd>{en.goal}</dd></div>
                      <div><dt>Where it shows</dt><dd>{en.where}</dd></div>
                      <div><dt>Main levers</dt><dd>{en.levers}</dd></div>
                      <div><dt>Measured by</dt><dd>{en.measured}</dd></div>
                    </dl>
                  )}
                </div>
              ))}
              <p className="sr-only" aria-live="polite">{e.name} selected</p>
            </div>
          </div>
        </div>
  );
}
