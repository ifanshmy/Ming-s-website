"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { highlights } from "@/content/site";
import { Photo } from "@/components/Photo";
import { SplitText } from "@/components/motion/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Dark section. On desktop the strip is pinned and scrubbed sideways by the
 * vertical scroll; on touch / small screens / reduced motion it is a normal
 * swipeable row with scroll snapping.
 */
export function Highlights() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference) and (min-height: 640px)", () => {
        const el = track.current!;
        gsap.set(el, { overflowX: "visible" });
        const distance = () => el.scrollWidth - el.clientWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="highlights"
      aria-labelledby="highlights-title"
      className="on-dark relative overflow-x-clip bg-surface-dark py-24 text-on-dark lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20"
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="sticker">{highlights.items.length} moments</p>
            <h2 id="highlights-title" className="mt-5 font-display text-display tracking-[-0.03em]">
              <SplitText text={highlights.stripTitle} trail={<span className="text-accent-soft">.</span>} />
            </h2>
          </div>
          <p className="max-w-[22rem] text-body text-on-dark-muted">Scroll sideways through the gallery, or keep scrolling down.</p>
        </div>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        data-lenis-prevent-wheel=""
        className="mt-14 flex snap-x snap-mandatory scroll-px-5 gap-5 sm:scroll-px-8 lg:scroll-px-16 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:gap-6 lg:px-16"
        aria-label="Competition and programme highlights"
      >
        {highlights.items.map((h, i) => (
          <li key={h.photo} className={`group w-[78vw] shrink-0 snap-start sm:w-[22rem] ${i % 2 ? "lg:mt-16" : ""}`}>
            <figure>
              <div className={`relative overflow-hidden ${i % 3 === 0 ? "arch aspect-[3/4]" : "aspect-[4/5] rounded-[1.5rem]"}`}>
                <Photo
                  name={h.photo}
                  fill
                  sizes="(min-width: 640px) 22rem, 78vw"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-entrance group-hover:scale-[1.05]"
                />
              </div>
              <figcaption className="mt-5">
                <span className="block font-display text-2xl italic">{h.title}</span>
                <span className="mt-1 block text-sm text-on-dark-muted">{h.meta}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
