import { contact, nav, services, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer theme-dark">
      <div className="container">
        <div className="footer-top">
          <nav aria-label="Footer">
            <ul>
              <li><a href="/">Home</a></li>
              {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
              <li><a href="/#faq">FAQ</a></li>
            </ul>
          </nav>
          <ul className="footer-social">
            <li><a href={contact.linkedin} target="_blank" rel="noopener me">LinkedIn</a></li>
            <li><a href="https://x.com/itsnicemonjose" target="_blank" rel="noopener me">X</a></li>
            <li><a href="https://www.instagram.com/itsnicemonjose" target="_blank" rel="noopener me">Instagram</a></li>
            <li><a href={contact.linktree} target="_blank" rel="noopener me">Linktree</a></li>
          </ul>
        </div>
        <nav className="footer-services" aria-label="Services">
          <p className="eyebrow">Services</p>
          <ul>
            {services.map((s) => <li key={s.slug}><a href={`/services/${s.slug}/`}>{s.title}</a></li>)}
          </ul>
        </nav>
        <p className="footer-word" aria-hidden="true">Nicemon<em>Jose</em></p>
        <div className="footer-bottom">
          <span>© 2026 Nicemon Jose · SEO, AEO and GEO Expert · Kottayam, Kerala, India</span>
          <span>Last updated <time dateTime={site.updated}>December 2026</time></span>
          <a href="#top" className="to-top" data-magnetic="0.4" aria-label="Back to top">↑</a>
        </div>
      </div>
    </footer>
  );
}
