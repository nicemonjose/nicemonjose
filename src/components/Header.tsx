"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { nav, services } from "@/data/site";

const SERVICES = "/services/";

export function Header() {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/";
  // On inner pages the active item comes from the URL; on the home page from the section in view.
  const fromPath =
    nav.find((n) => (n.href === "/" ? pathname === "/" : n.href !== "/#work" && pathname.startsWith(n.href)))?.href ?? "";
  const [active, setActive] = useState<string>(fromPath);
  useEffect(() => setActive(fromPath), [fromPath]);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mmServices, setMmServices] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 24);
      const hide = y > 420 && y > last + 4;
      setHidden(hide);
      if (hide) setDropOpen(false);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Active section (home page only)
  useEffect(() => {
    if (!isHome) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setActive(nav.find((n) => n.section === e.target.id)?.href ?? "");
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => { const el = document.getElementById(n.section); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [isHome]);

  // Lock scroll + Escape to close menus
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) setMmServices(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setDropOpen(false); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const openDrop = () => { window.clearTimeout(closeTimer.current); setDropOpen(true); };
  const closeDrop = () => { window.clearTimeout(closeTimer.current); closeTimer.current = window.setTimeout(() => setDropOpen(false), 160); };

  const hrefFor = (href: string) => (isHome && href === "/" ? "#top" : isHome && href === "/#work" ? "#work" : href);
  const current = (href: string) => (active === href ? (isHome ? "true" : "page") : undefined);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className={`site-header${hidden && !open ? " is-hidden" : ""}${scrolled ? " is-scrolled" : ""}`}>
        <a href={isHome ? "#top" : "/"} className="brand" aria-label={isHome ? "Nicemon Jose, back to top" : "Nicemon Jose, home"} data-cursor={isHome ? "Top" : "Home"}>
          <span className="brand-mark" aria-hidden="true">NJ</span>
          <span className="brand-name">Nicemon Jose</span>
        </a>

        <nav className="nav-pill" aria-label="Primary">
          <ul>
            {nav.map((n) => {
              const link = (
                <a href={hrefFor(n.href)} aria-current={current(n.href)}>
                  {active === n.href && <motion.span layoutId="nav-active" className="nav-active" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="nav-label">{n.label}</span>
                </a>
              );
              if (n.href !== SERVICES) return <li key={n.href}>{link}</li>;
              return (
                <li
                  key={n.href}
                  className={`has-drop${dropOpen ? " is-open" : ""}`}
                  onMouseEnter={openDrop}
                  onMouseLeave={closeDrop}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropOpen(false); }}
                >
                  {link}
                  <button
                    type="button"
                    className="drop-toggle"
                    aria-expanded={dropOpen}
                    aria-controls="services-menu"
                    aria-label={dropOpen ? "Hide services list" : "Show services list"}
                    onClick={() => setDropOpen((o) => !o)}
                  >
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" /></svg>
                  </button>
                  <AnimatePresence>
                    {dropOpen && (
                      <motion.div
                        id="services-menu"
                        className="drop"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <ul className="drop-grid">
                          {services.map((s, i) => {
                            const href = `/services/${s.slug}/`;
                            return (
                              <li key={s.slug}>
                                <a href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setDropOpen(false)}>
                                  <span className="drop-num">{String(i + 1).padStart(2, "0")}</span>
                                  <span className="drop-text">
                                    <span className="drop-title">{s.title}</span>
                                    <span className="drop-tag">{s.tag}</span>
                                  </span>
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                        <a className="drop-all" href={SERVICES} onClick={() => setDropOpen(false)}>
                          View all services <span aria-hidden="true">&rarr;</span>
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <a href="/contact/" className="btn btn-ember btn-sm header-cta" data-magnetic="0.25">
          <span>Let&rsquo;s talk</span>
        </a>

        <button
          className={`menu-btn${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              <ol>
                {nav.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="mm-row">
                      <a href={n.href} onClick={() => setOpen(false)} aria-current={pathname === n.href ? "page" : undefined}>
                        <span className="mm-num">0{i + 1}</span>
                        {n.label}
                      </a>
                      {n.href === SERVICES && (
                        <button
                          type="button"
                          className={`mm-toggle${mmServices ? " is-open" : ""}`}
                          aria-expanded={mmServices}
                          aria-controls="mm-services"
                          aria-label={mmServices ? "Hide services" : "Show services"}
                          onClick={() => setMmServices((o) => !o)}
                        >
                          <span /><span />
                        </button>
                      )}
                    </div>
                    {n.href === SERVICES && (
                      <AnimatePresence initial={false}>
                        {mmServices && (
                          <motion.ul
                            id="mm-services"
                            className="mm-sub"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          >
                            {services.map((s) => {
                              const href = `/services/${s.slug}/`;
                              return (
                                <li key={s.slug}>
                                  <a href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined}>{s.title}</a>
                                </li>
                              );
                            })}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    )}
                  </motion.li>
                ))}
              </ol>
            </nav>
            <p className="mm-foot">Kottayam, Kerala · India &amp; the GCC</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
