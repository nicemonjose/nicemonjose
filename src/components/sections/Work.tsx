"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { caseStudies, type CaseStudy } from "@/data/site";
import { EntityMap } from "@/components/EntityMap";
import { SplitWords } from "@/components/SplitWords";

function CaseCard({ cs }: { cs: CaseStudy }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const proofDialog = useRef<HTMLDialogElement>(null);
  const proof = cs.proof;
  return (
    <article className={`case tone-${cs.tone}`} id={cs.id} aria-labelledby={`${cs.id}-title`}>
      <div className="case-info">
        <p className="case-meta">
          <span className="case-index">{cs.index}</span>
          <span>{cs.sector}</span>
          <span>{cs.market}</span>
          <span>{cs.timeframe}</span>
        </p>
        <h3 id={`${cs.id}-title`} className="case-title">{cs.title}</h3>

        <div className="case-metric">
          <b>{cs.metric}</b>
          <span>{cs.metricLabel}</span>
        </div>

        <p className="case-summary">{cs.summary}</p>

        <ul className="case-outcomes" aria-label="Outcomes">
          {cs.outcomes.map((o) => <li key={o}>{o}</li>)}
        </ul>

        <div className="case-foot">
          <p className="case-role"><span>Role</span>{cs.role}</p>
          <button type="button" className="btn btn-line btn-sm" onClick={() => dialog.current?.showModal()} data-cursor="Open">
            <span>Read the approach</span>
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>
      </div>

      <div className={`case-visual${proof ? " has-proof" : ""}`} data-cursor="Entities">
        <EntityMap center={cs.hub} entities={cs.entities} tone={cs.tone} />
        <div className="case-queries" aria-label="Example queries ranked">
          {cs.queries.map((q) => (
            <span key={q} className="query">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              {q}
            </span>
          ))}
        </div>
        {proof && (
          <button type="button" className="proof" onClick={() => proofDialog.current?.showModal()} aria-label={`Enlarge the Search Console graph: ${proof.stats}, ${proof.period}`} data-cursor="Zoom">
            <img src={`${proof.image}-720.webp`} srcSet={`${proof.image}-720.webp 720w, ${proof.image}.webp ${proof.width}w`} sizes="(max-width: 1023px) 86vw, 540px" width={proof.width} height={proof.height} alt={proof.alt} loading="lazy" decoding="async" />
            <span className="proof-cap"><b>Google Search Console</b> · {proof.period}</span>
          </button>
        )}
      </div>

      {proof && (
        <dialog ref={proofDialog} className="case-dialog proof-dialog" aria-labelledby={`${cs.id}-proof`} onClick={(e) => { if (e.target === proofDialog.current) proofDialog.current?.close(); }}>
          <div className="dialog-inner">
            <header>
              <p className="eyebrow">Google Search Console · {proof.period}</p>
              <h4 id={`${cs.id}-proof`} className="proof-title">{proof.stats}</h4>
              <button type="button" className="dialog-close" onClick={() => proofDialog.current?.close()} aria-label="Close">×</button>
            </header>
            <div className="proof-full" tabIndex={0} role="region" aria-label="Search Console graph">
              <img src={`${proof.image}.webp`} width={proof.width} height={proof.height} alt={proof.alt} loading="lazy" decoding="async" />
            </div>
          </div>
        </dialog>
      )}

      <dialog ref={dialog} className="case-dialog" aria-labelledby={`${cs.id}-dlg`} onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}>
        <div className="dialog-inner">
          <header>
            <p className="eyebrow">Case study {cs.index} · {cs.market}</p>
            <h4 id={`${cs.id}-dlg`} className="display-md">{cs.title}</h4>
            <button type="button" className="dialog-close" onClick={() => dialog.current?.close()} aria-label="Close">×</button>
          </header>
          <p className="dialog-lead">{cs.summary}</p>
          <ol className="approach">
            {cs.approach.map((a, i) => (
              <li key={a.title}>
                <span>0{i + 1}</span>
                <h5>{a.title}</h5>
                <p>{a.text}</p>
              </li>
            ))}
          </ol>
          <p className="dialog-result"><b>Result:</b> {cs.outcomes.join(" · ")}.</p>
        </div>
      </dialog>
    </article>
  );
}

/** `ids` limits the gallery to some case studies (service pages); `contactHref` points the closing button. */
export function Work({ ids, eyebrow = "03 — Featured work", contactHref = "#contact" }: { ids?: string[]; eyebrow?: string; contactHref?: string }) {
  const list = ids ? caseStudies.filter((c) => ids.includes(c.id)) : caseStudies;
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      const on = mq.matches;
      setPinned(on);
      if (on && track.current) setDistance(Math.max(0, track.current.scrollWidth - innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    mq.addEventListener("change", measure);
    addEventListener("resize", measure);
    return () => { ro.disconnect(); mq.removeEventListener("change", measure); removeEventListener("resize", measure); };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const distRef = useRef(0);
  distRef.current = distance;
  const x = useTransform(smooth, (v) => -v * distRef.current);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <section id="work" className="work theme-dark" aria-labelledby="work-title">
      <div
        ref={outer}
        className={`work-pin${pinned ? " is-pinned" : ""}`}
        style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
      >
        <div className="work-sticky">
          <motion.div ref={track} className="work-track" style={pinned ? { x } : undefined}>
            <div className="work-intro">
              <span className="eyebrow">{eyebrow}</span>
              <h2 id="work-title" className="display-xl" data-reveal>
                <SplitWords text="SEO case studies and *results*" />
              </h2>
              <p>
                {list.length === caseStudies.length
                  ? "Three client projects in UAE real estate, Indian forex and Indian lending. Each built on Semantic SEO and topical authority, with no paid campaigns or aggressive link building."
                  : "Client work where this service played a central role, built on Semantic SEO and topical authority with no paid campaigns."}
              </p>
              <p className="work-hint" aria-hidden="true">
                <span>{pinned ? "Keep scrolling" : "Scroll"}</span>
                <i />
              </p>
            </div>

            {list.map((cs) => <CaseCard key={cs.id} cs={cs} />)}

            <div className="work-outro">
              <p className="display-lg">Your brand <em>could be next.</em></p>
              <a href={contactHref} className="btn btn-ember" data-magnetic="0.3"><span>Start a project</span></a>
            </div>
          </motion.div>

          {pinned && (
            <div className="work-progress" aria-hidden="true">
              <motion.span style={{ scaleX: bar }} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
