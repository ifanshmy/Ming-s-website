"use client";
import { useEffect, useRef } from "react";

/**
 * A berry sparkle with a soft pastel ring that follows a little behind.
 * Over links and buttons the ring blooms; over photos (data-cursor="view")
 * it turns into a tiny camera. Mouse/trackpad only; touch keeps the default.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(any-pointer: fine)").matches) return;
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = dot.current!;
    const r = ring.current!;
    let x = -100, y = -100, rx = x, ry = y, raf = 0;
    root.classList.add("has-cursor");

    const loop = () => {
      const k = reduce ? 1 : 0.2;
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      x = e.clientX;
      y = e.clientY;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      root.dataset.cursorOn = "";
      // A modal <dialog> sits above everything: hand back the native cursor there
      root.classList.toggle("has-cursor", !document.querySelector("dialog[open]"));
      const t = (e.target as Element | null)?.closest?.("[data-cursor], a, button, input, textarea, select, summary, label");
      const devPanel = (e.target as Element | null)?.tagName === "NEXTJS-PORTAL";
      const mode = devPanel ? "text" : !t ? "" : t.matches("input, textarea") ? "text" : t.getAttribute("data-cursor") || "link";
      r.dataset.mode = mode;
      d.dataset.mode = mode;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => delete root.dataset.cursorOn;
    const onDown = () => r.classList.add("is-down");
    const onUp = () => r.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      delete root.dataset.cursorOn;
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div aria-hidden className="cursor-layer">
      <div ref={ring} className="cursor-ring">
        <i>
          {/* tiny camera */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
        </i>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
