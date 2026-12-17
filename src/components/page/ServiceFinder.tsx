"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { services } from "@/data/site";
import { serviceFinder } from "@/data/pages";

/** "Which service do I need?": pick a problem, get the matching service pages.
 *  Every answer is in the HTML (inactive ones are `hidden`), so crawlers see them all. */
export function ServiceFinder() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="finder">
      <div className="finder-tabs" role="tablist" aria-label="Choose your situation" aria-orientation="vertical">
        {serviceFinder.map((f, i) => (
          <button
            key={f.problem}
            id={`finder-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`finder-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className="finder-tab"
            onClick={(e) => { setActive(i); e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" }); }}
            onKeyDown={(e) => {
              if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
              e.preventDefault();
              const next = (active + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + serviceFinder.length) % serviceFinder.length;
              setActive(next);
              document.getElementById(`finder-tab-${next}`)?.focus();
            }}
          >
            <span className="finder-q">&ldquo;{f.problem}&rdquo;</span>
          </button>
        ))}
      </div>

      <div className="finder-panels">
        {serviceFinder.map((f, i) => (
          <div key={f.problem} id={`finder-panel-${i}`} role="tabpanel" aria-labelledby={`finder-tab-${i}`} hidden={active !== i} className="finder-panel">
            {/* Remount on activation so the entrance plays; content is always rendered. */}
                <motion.div
                  key={active === i ? "on" : "off"}
                  initial={reduce || active !== i ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="finder-label">Where to start</p>
                  <p className="finder-answer">{f.answer}</p>
                  <ul className="finder-links">
                    {f.slugs.map((slug) => {
                      const s = services.find((x) => x.slug === slug)!;
                      return (
                        <li key={slug}>
                          <a href={`/services/${slug}/`} data-cursor="Open">
                            <span className="finder-tag">{s.tag}</span>
                            <strong>{s.title}</strong>
                            <span className="finder-arrow" aria-hidden="true">→</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
