"use client";
import { useEffect } from "react";

const RADIUS = 190; // px around the cursor that letters react to

/**
 * Letters of the hero name react to how close the cursor is: the nearest ones
 * soften, thicken a little and blend toward the accent colour, fading out with
 * distance. Each letter gets a --p value (0..1) that the CSS in .morph reads.
 */
export function ProximityName({ targetId }: { targetId: string }) {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const title = document.getElementById(targetId);
    if (!title) return;
    let letters: HTMLElement[] = [];
    let raf = 0;
    let x = -9999;
    let y = -9999;

    const collect = () => {
      letters = Array.from(title.querySelectorAll<HTMLElement>(".morph")).filter((el) => el.offsetParent !== null);
    };
    const paint = () => {
      raf = 0;
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
        const p = Math.max(0, 1 - d / RADIUS);
        el.style.setProperty("--p", (p * p).toFixed(3));
      }
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!letters.length) collect();
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const reset = () => {
      x = -9999;
      y = -9999;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    collect();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("resize", collect);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", collect);
    };
  }, [targetId]);

  return null;
}
