"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { nav } from "@/data/site";

export function Header() {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/";
  // On inner pages the active item comes from the URL; on the home page from the section in view.
  const fromPath = nav.find((n) => n.href !== "/#work" && pathname.startsWith(n.href))?.href ?? "";
  const [active, setActive] = useState<string>(fromPath);
  useEffect(() => setActive(fromPath), [fromPath]);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 24);
      setHidden(y > 420 && y > last + 4);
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
    ["top", ...nav.map((n) => n.section)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [isHome]);

  // Lock scroll + Escape to close for mobile menu
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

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
            {nav.filter((n) => n.href !== "/contact/").map((n) => (
              <li key={n.href}>
                <a href={isHome && n.href === "/#work" ? "#work" : n.href} aria-current={active === n.href ? (isHome ? "true" : "page") : undefined}>
                  {active === n.href && <motion.span layoutId="nav-active" className="nav-active" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="nav-label">{n.label}</span>
                </a>
              </li>
            ))}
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
                {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a href={n.href} onClick={() => setOpen(false)} aria-current={pathname === n.href ? "page" : undefined}>
                      <span className="mm-num">0{i + 1}</span>
                      {n.label}
                    </a>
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
