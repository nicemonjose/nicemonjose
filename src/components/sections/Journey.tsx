"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { process, experience } from "@/data/site";
import { SplitWords } from "@/components/SplitWords";

/** Six-step method: sticky title + scroll-filled rail. */
export function Process({ eyebrow = "04 — Method", sheet = false }: { eyebrow?: string; sheet?: boolean }) {
  const procRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: procRef, offset: ["start 70%", "end 60%"] });
  const rail = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section id="process" className={`process${sheet ? " theme-light section-sheet" : ""}`} aria-labelledby="process-title">
      <div className="container process-grid">
        <div className="process-aside">
          <div className="sticky" data-reveal>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="process-title" className="display-lg">
              <SplitWords text="A six-step *process*" />
            </h2>
            <p className="section-sub">The same six steps on every project, refined across 60+ engagements.</p>
          </div>
        </div>

        <ol className="process-list" ref={procRef}>
          <motion.span className="rail-fill" style={{ scaleY: rail }} aria-hidden="true" />
          {process.map((s, i) => (
            <li key={s.title} className="process-step" data-reveal>
              <span className="process-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Career timeline: the line draws as you scroll. */
export function Experience({ eyebrow = "05 — Journey" }: { eyebrow?: string }) {
  const expRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: expRef, offset: ["start 75%", "end 60%"] });
  const rail = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="experience-title" className="display-lg">
              <SplitWords text="Career and *experience*" />
            </h2>
          </div>
          <p className="section-sub">From social media in 2017 to leading an agency SEO team in Kochi.</p>
        </div>

        <ol className="timeline" ref={expRef}>
          <motion.span className="rail-fill" style={{ scaleY: rail }} aria-hidden="true" />
          {experience.map((job, i) => (
            <li key={`${job.org}-${job.from}`} className={`tl${job.current ? " is-current" : ""}`} data-reveal style={{ "--delay": `${i * 40}ms` } as React.CSSProperties}>
              <p className="tl-date">
                <time>{job.from}</time> — <time>{job.to}</time>
              </p>
              <div className="tl-card" data-spotlight>
                <h3>{job.role}</h3>
                <p className="tl-org">{job.org} · {job.place}{job.current && <span className="now">Now</span>}</p>
                <p>{job.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Home page: the method on a light sheet, with a pointer to the career story on /about/. */
export function Journey({ method = "04 — Method" }: { method?: string }) {
  return (
    <div className="theme-light section-sheet journey">
      <Process eyebrow={method} />
      <div className="container journey-more" data-reveal>
        <p>Seven years, five roles, from social media to leading an SEO team.</p>
        <a href="/about/#career" className="link-arrow">Read the career story <span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}
