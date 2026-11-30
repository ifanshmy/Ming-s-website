"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/** Wrap each word (or each CJK character) of an element's text in a span, once. */
function splitWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.split) return Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
  el.dataset.split = "1";
  const out: HTMLElement[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const frag = document.createDocumentFragment();
    for (const part of node.data.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.append(part);
        continue;
      }
      const pieces = /[　-鿿＀-￯]/.test(part) ? Array.from(part) : [part];
      for (const p of pieces) {
        const s = document.createElement("span");
        s.textContent = p;
        s.dataset.w = "";
        s.className = "hover-word";
        frag.append(s);
        out.push(s);
      }
    }
    node.replaceWith(frag);
  }
  return out;
}

/**
 * Scroll-linked effects, declared with data attributes so components stay simple:
 *   data-fx="card"     rises, straightens and grows into place as it scrolls in
 *   data-fx="words"    words are split so each one reacts on hover (see .hover-word in CSS)
 *   data-fx="drift" data-speed="1.5"  floats at its own speed (parallax)
 * All off under prefers-reduced-motion.
 */
export function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    // Hover-only text: split paragraphs into words (works with or without motion)
    document.querySelectorAll<HTMLElement>('[data-fx="words"]').forEach((el) => splitWords(el));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-fx="card"]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 90, rotate: i % 2 ? 2.5 : -2.5, scale: 0.92 },
          { y: 0, rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 60%", scrub: 0.6 } },
        );
      });
      gsap.utils.toArray<HTMLElement>('[data-fx="drift"]').forEach((el) => {
        const speed = Number(el.dataset.speed ?? 1);
        gsap.fromTo(
          el,
          { y: 50 * speed },
          { y: -50 * speed, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [pathname]);

  return null;
}
