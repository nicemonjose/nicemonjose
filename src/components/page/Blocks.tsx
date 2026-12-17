import { SplitWords } from "@/components/SplitWords";
import { contact, faqs as allFaqs, services, type Service } from "@/data/site";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

/** The two standard calls to action. */
export function Ctas({ light = false }: { light?: boolean }) {
  return (
    <>
      <a href="/contact/" className={`btn ${light ? "btn-light" : "btn-ember"}`} data-magnetic="0.3">
        <span>Let&rsquo;s talk</span>
        <Arrow />
      </a>
      <a href={contact.whatsappAudit} className="btn btn-ghost" target="_blank" rel="noopener" data-magnetic="0.3" data-cursor="Chat">
        <span>Free SEO audit on WhatsApp</span>
      </a>
    </>
  );
}

/** Closing call-to-action band, dark sheet with the contact glow. */
export function CtaBand({ title = "Ready to be *found and featured?*", text }: { title?: string; text?: string }) {
  return (
    <section className="cta-band theme-dark section-sheet" aria-labelledby="cta-title">
      <div className="contact-aura" aria-hidden="true" />
      <div className="container cta-inner" data-reveal>
        <span className="eyebrow">Next step</span>
        <h2 id="cta-title" className="display-xl"><SplitWords text={title} /></h2>
        <p className="section-sub">
          {text ?? "Send your website and what you need help with. I reply the same day, by email or WhatsApp."}
        </p>
        <div className="page-actions"><Ctas /></div>
      </div>
    </section>
  );
}

/** FAQ accordion: pass `items` (page-specific Q&As) or `questions` (picked from the home FAQ by text).
 *  Page-specific items also get FAQPage structured data. */
export function FaqBlock({
  questions = [],
  items: own,
  title = "Frequently asked *questions*",
  eyebrow = "FAQ",
}: {
  questions?: string[];
  items?: { q: string; a: string }[];
  title?: string;
  eyebrow?: string;
}) {
  const items = own ?? (questions.map((q) => allFaqs.find((f) => f.q === q)).filter(Boolean) as typeof allFaqs);
  if (!items.length) return null;
  const ld = own
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: own.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;
  return (
    <section className="page-faq theme-light section-sheet" aria-labelledby="faq-title">
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <div className="container faq">
        <div className="faq-head" data-reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id="faq-title" className="display-md"><SplitWords text={title} /></h2>
        </div>
        <div className="faq-list">
          {items.map((f, i) => (
            <details key={f.q} className="faq-item" data-reveal open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-a"><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Grid of service cards linking to each service page. */
export function ServiceCards({ items = services, numbered = true }: { items?: readonly Service[]; numbered?: boolean }) {
  return (
    <ul className="svc-grid">
      {items.map((s, i) => (
        <li key={s.slug} data-reveal style={{ "--delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
          <a href={`/services/${s.slug}/`} className="svc-card" data-spotlight data-cursor="Open">
            <span className="svc-top">
              {numbered && <span className="svc-n">{String(services.indexOf(s) + 1).padStart(2, "0")}</span>}
              <span className="svc-tag">{s.tag}</span>
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="svc-more">
              View service <Arrow />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
