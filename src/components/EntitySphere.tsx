"use client";

import { useEffect, useRef } from "react";

type Node3 = { x: number; y: number; z: number; label?: string };

/**
 * A rotating 3D "entity graph": real topics from the site placed on a sphere,
 * joined to their nearest neighbours. Drawn on a 2D canvas with perspective
 * projection (no WebGL / three.js needed). The pointer tilts the sphere.
 * Pauses when off-screen or when the tab is hidden; static under reduced motion.
 */
export function EntitySphere({ labels }: { labels: string[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 760px)").matches;
    const dots = small ? 46 : 90;

    // Fibonacci sphere distribution
    const nodes: Node3[] = [];
    const total = dots;
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = Math.PI * (3 - Math.sqrt(5)) * i;
      nodes.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r });
    }
    const step = Math.floor(total / labels.length);
    const shown = small ? labels.slice(0, 12) : labels;
    shown.forEach((l, i) => (nodes[(i * step + 3) % total].label = l));

    // Precompute edges: each node to its 2 nearest
    const edges: [number, number][] = [];
    nodes.forEach((a, i) => {
      const near = nodes
        .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2 }))
        .filter((o) => o.j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 2);
      near.forEach((n) => { if (i < n.j) edges.push([i, n.j]); });
    });

    let w = 0, h = 0, dpr = 1, R = 0, cx = 0, cy = 0;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const rect = cv.getBoundingClientRect();
      w = rect.width; h = rect.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(w, h) * (small ? 0.42 : 0.4);
      cx = w * (small ? 0.5 : 0.62);
      cy = h * (small ? 0.42 : 0.5);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    let rotY = 0.6, rotX = -0.25, tx = 0, ty = 0, raf = 0, visible = true;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth - 0.5) * 0.9;
      ty = (e.clientY / innerHeight - 0.5) * 0.6;
    };
    addEventListener("pointermove", onMove, { passive: true });

    const css = getComputedStyle(document.documentElement);
    const ember = css.getPropertyValue("--ember").trim() || "#FF8A3D";
    const signal = css.getPropertyValue("--signal").trim() || "#3DDC97";
    const font = `500 ${small ? 10 : 12}px ${css.getPropertyValue("--f-poppins") || "sans-serif"}`;

    const project = (n: Node3) => {
      // rotate Y then X
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const x1 = n.x * cosY - n.z * sinY;
      const z1 = n.x * sinY + n.z * cosY;
      const y2 = n.y * cosX - z1 * sinX;
      const z2 = n.y * sinX + z1 * cosX;
      const persp = 2.6 / (2.6 + z2);
      return { sx: cx + x1 * R * persp, sy: cy + y2 * R * persp, z: z2, s: persp };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const pts = nodes.map(project);
      ctx.lineWidth = 1;
      for (const [a, b] of edges) {
        const pa = pts[a], pb = pts[b];
        const depth = (2 - (pa.z + pb.z) / 2) / 3; // 0..1, front brighter
        ctx.strokeStyle = `rgba(242,238,230,${0.03 + depth * 0.13})`;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }
      ctx.font = font;
      ctx.textBaseline = "middle";
      const order = pts.map((p, i) => ({ p, i })).sort((a, b) => b.p.z - a.p.z);
      for (const { p, i } of order) {
        const front = (1 - p.z) / 2; // 0 back .. 1 front
        const n = nodes[i];
        if (n.label) {
          const col = i % 2 ? ember : signal;
          ctx.globalAlpha = 0.25 + front * 0.75;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.6 * p.s, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(242,238,230,${0.2 + front * 0.7})`;
          ctx.fillText(n.label, p.sx + 8, p.sy);
        } else {
          ctx.globalAlpha = 0.15 + front * 0.5;
          ctx.fillStyle = "#F2EEE6";
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 1.2 * p.s, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      rotY += 0.0018 + tx * 0.004;
      rotX += (-0.25 + ty - rotX) * 0.03;
      draw();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(tick);
    });
    io.observe(cv);
    const onVis = () => {
      visible = !document.hidden;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);

    if (reduce) draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [labels]);

  return <canvas ref={canvas} className="entity-sphere" aria-hidden="true" />;
}
