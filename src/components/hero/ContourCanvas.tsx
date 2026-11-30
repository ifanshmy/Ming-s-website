"use client";
import { useEffect, useRef } from "react";

/**
 * Signature moment: slow pastel contour lines (like a topographic map of
 * somewhere she hasn't been yet) that swell gently toward the cursor.
 * 2D canvas + marching squares. Paused when off-screen or the tab is hidden;
 * drawn once and frozen under prefers-reduced-motion.
 */
const LEVELS = 11;
const CELL_DESKTOP = 16;
const CELL_MOBILE = 22;

export function ContourCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const colA = css.getPropertyValue("--contour-a").trim() || "#f0b9ca";
    const colB = css.getPropertyValue("--contour-b").trim() || "#c9bccb";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = matchMedia("(pointer: coarse)").matches;

    let w = 0, h = 0, cell = CELL_DESKTOP, cols = 0, rows = 0;
    let field = new Float32Array(0);
    let raf = 0, visible = true, last = 0, t = Math.random() * 100;
    const pointer = { x: 0.62, y: 0.45, tx: 0.62, ty: 0.45, strength: 0, target: 0 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, coarse ? 1 : 1.5);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = w < 768 ? CELL_MOBILE : CELL_DESKTOP;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      field = new Float32Array(cols * rows);
    };

    const sample = () => {
      const aspect = w / Math.max(h, 1);
      const px = pointer.x, py = pointer.y, s = pointer.strength;
      for (let j = 0; j < rows; j++) {
        const v = j / (rows - 1);
        for (let i = 0; i < cols; i++) {
          const u = i / (cols - 1);
          const x = u * aspect * 2.2, y = v * 2.2;
          let f =
            Math.sin(x * 1.3 + t * 0.13) * 0.5 +
            Math.sin(y * 1.7 - t * 0.11 + Math.sin(x * 0.8 + t * 0.07)) * 0.45 +
            Math.sin((x + y) * 0.9 + t * 0.05) * 0.35 +
            Math.cos(Math.hypot(x - aspect * 1.4, y - 1.0) * 2.1 - t * 0.09) * 0.3;
          const dx = (u - px) * aspect, dy = v - py;
          f += Math.exp(-(dx * dx + dy * dy) * 9) * 0.9 * s;
          field[j * cols + i] = f;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.lineJoin = "round";
      for (let l = 0; l < LEVELS; l++) {
        const iso = -1.35 + (l / (LEVELS - 1)) * 2.7;
        ctx.strokeStyle = l % 3 === 0 ? colB : colA;
        ctx.globalAlpha = l % 3 === 0 ? 0.55 : 0.85;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i], b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
            let idx = 0;
            if (a > iso) idx |= 8;
            if (b > iso) idx |= 4;
            if (c > iso) idx |= 2;
            if (d > iso) idx |= 1;
            if (idx === 0 || idx === 15) continue;
            const x = i * cell, y = j * cell;
            const top = () => [x + cell * ((iso - a) / (b - a)), y] as const;
            const right = () => [x + cell, y + cell * ((iso - b) / (c - b))] as const;
            const bottom = () => [x + cell * ((iso - d) / (c - d)), y + cell] as const;
            const left = () => [x, y + cell * ((iso - a) / (d - a))] as const;
            const seg = (p: readonly [number, number], q: readonly [number, number]) => {
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            };
            switch (idx) {
              case 1: case 14: seg(left(), bottom()); break;
              case 2: case 13: seg(bottom(), right()); break;
              case 3: case 12: seg(left(), right()); break;
              case 4: case 11: seg(top(), right()); break;
              case 6: case 9: seg(top(), bottom()); break;
              case 7: case 8: seg(left(), top()); break;
              case 5: seg(left(), top()); seg(bottom(), right()); break;
              case 10: seg(top(), right()); seg(left(), bottom()); break;
            }
          }
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // ~30fps is plenty for slow drift
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.033;
      last = now;
      t += dt * 2.2;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      pointer.strength += (pointer.target - pointer.strength) * 0.05;
      sample();
      draw();
    };

    const start = () => { if (!raf && visible && !document.hidden && !reduced) { last = 0; raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left) / r.width;
      pointer.ty = (e.clientY - r.top) / r.height;
      pointer.target = 1;
    };
    const onLeave = () => { pointer.target = 0; };
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    sample();
    draw();

    const ro = new ResizeObserver(() => { resize(); sample(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop(); });
    io.observe(canvas);
    const host = canvas.parentElement!;
    if (!coarse) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
