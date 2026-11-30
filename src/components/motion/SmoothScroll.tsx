"use client";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

function disableSmoothing(lenis: NonNullable<ReturnType<typeof useLenis>>) {
  lenis.options.smoothWheel = false;
  lenis.options.lerp = 1;
}

/** Keeps GSAP ScrollTrigger in step with Lenis, and turns smoothing off for reduced motion. */
function LenisBridge() {
  const lenis = useLenis(() => ScrollTrigger.update());
  useEffect(() => {
    if (!lenis) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) disableSmoothing(lenis);
    ScrollTrigger.refresh();
  }, [lenis]);
  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ autoRaf: true, smoothWheel: true, anchors: true, lerp: 0.1 }}>
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}
