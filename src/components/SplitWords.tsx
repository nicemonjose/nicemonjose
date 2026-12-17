import { Fragment } from "react";

/**
 * Renders text as masked words that rise into place when the parent [data-reveal]
 * gets [data-in]. Pure CSS, server-rendered: crawlers and no-JS users get the full text.
 * Wrap a phrase in *asterisks* to render it in the accent style.
 */
export function SplitWords({ text, start = 0 }: { text: string; start?: number }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  let i = start;
  return (
    <>
      {parts.map((part, pi) => {
        const em = part.startsWith("*") && part.endsWith("*");
        const words = (em ? part.slice(1, -1) : part).split(/(\s+)/);
        const inner = words.map((w, wi) =>
          /^\s+$/.test(w) ? (
            <Fragment key={wi}> </Fragment>
          ) : w ? (
            <span className="w" key={wi}>
              <span className="wi" style={{ "--i": i++ } as React.CSSProperties}>{w}</span>
            </span>
          ) : null
        );
        return em ? <em key={pi}>{inner}</em> : <Fragment key={pi}>{inner}</Fragment>;
      })}
    </>
  );
}
