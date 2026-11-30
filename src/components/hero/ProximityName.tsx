"use client";
import { useEffect } from "react";

const RADIUS = 190; // px around the cursor that letters react to
const INK = [43, 35, 66]; // --raw-ink-900
const BERRY = [149, 44, 94]; // --raw-berry-600
const mix = (p: number) => `rgb(${INK.map((c, i) => Math.round(c + (BERRY[i] - c) * p)).join(", ")})`;

/**
 * Letters of the hero name react to how close the cursor is: the nearest ones
 * soften, thicken a little and blend toward the accent colour, fading out with
 * distance. Values are written straight onto each letter.
 */
export function ProximityName({ targetId }: { targetId: string }) {
  useEffect(() => {
    if (!matchMedia("(any-pointer: fine)").matches) return;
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
        const p = Math.max(0, 1 - d / RADIUS) ** 2;
        // set the values directly (no CSS calc) so every browser shows it
        el.style.fontVariationSettings = `"SOFT" ${(30 + p * 70).toFixed(1)}, "wght" ${(340 + p * 220).toFixed(0)}`;
        el.style.color = mix(p);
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
