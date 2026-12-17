"use client";

import { useEffect, useRef } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Page-wide behaviour, mounted once:
 *  - scroll reveals for [data-reveal] (CSS does the animation; this only adds [data-in])
 *  - magnetic pull for [data-magnetic]
 *  - pointer spotlight variables for [data-spotlight]
 *  - custom cursor on fine pointers
 */
export function Interactions() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  // Reveals
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reduced() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            // An attribute, not a class: React re-renders rewrite className and would drop it
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Magnetic elements + spotlight cards
  useEffect(() => {
    if (!finePointer() || reduced()) return;
    const mags = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups: (() => void)[] = [];
    for (const el of mags) {
      const strength = Number(el.dataset.magnetic || 0.35);
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
      };
      const leave = () => (el.style.transform = "");
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    }
    const onSpot = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-spotlight]");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onSpot, { passive: true });
    cleanups.push(() => document.removeEventListener("pointermove", onSpot));
    return () => cleanups.forEach((c) => c());
  }, []);

  // Cursor
  useEffect(() => {
    if (!finePointer() || reduced()) return;
    document.documentElement.classList.add("has-cursor");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, summary, [data-cursor], input, textarea, label");
      const ringEl = ring.current;
      if (!ringEl) return;
      const text = t?.dataset.cursor ?? "";
      ringEl.classList.toggle("is-hover", !!t);
      ringEl.classList.toggle("has-label", !!text);
      ringEl.classList.toggle("is-text", !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA"));
      if (label.current) label.current.textContent = text;
    };
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const down = () => ring.current?.classList.add("is-down");
    const up = () => ring.current?.classList.remove("is-down");
    const out = (e: MouseEvent) => { if (!e.relatedTarget) ring.current?.classList.add("is-gone"); };
    const over = () => ring.current?.classList.remove("is-gone");
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    document.addEventListener("mouseout", out);
    document.addEventListener("mouseover", over);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      document.removeEventListener("mouseout", out);
      document.removeEventListener("mouseover", over);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={label} />
      </div>
    </>
  );
}
