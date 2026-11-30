"use client";
import Link from "next/link";
import { useState } from "react";
import { current } from "@/content/site";
import { T } from "@/lib/i18n";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

/** Wix "Our Projects": the smart-plug slideshow next to the "currently serving" text. */
export function CurrentProject() {
  const [index, setIndex] = useState(0);
  const slides = current.slides;
  const slide = slides[index];
  const go = (d: number) =>
    setIndex((i) => (i + d + slides.length) % slides.length);

  return (
    <section
      id="projects"
      aria-labelledby="current-title"
      className="scallop wash-sky grain py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-16">
        <div className="lg:col-span-7" data-fx="card">
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Smart plug photos"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
            className="rounded-[2rem] bg-surface-paper p-3 shadow-snap"
          >
            <div
              data-cursor="view"
              className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-sky"
            >
              {slides.map((s, i) => (
                <div
                  key={s.photo}
                  aria-hidden={i !== index}
                  className={`absolute inset-0 transition-opacity duration-500 ease-entrance ${i === index ? "opacity-100" : "opacity-0"}`}
                >
                  <Photo
                    name={s.photo}
                    fill
                    sizes="(min-width: 1024px) 52vw, 94vw"
                    className="h-full w-full"
                    priority={i === 0}
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-4 pb-1">
              <p aria-live="polite" className="font-display text-lg italic">
                <T v={slide.caption} />
                <span className="ml-3 font-sans text-sm not-italic text-muted">
                  {index + 1} / {slides.length}
                </span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  className="grid h-11 w-11 place-items-center rounded-full bg-sky text-lg transition-colors hover:bg-sky-deep"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  className="grid h-11 w-11 place-items-center rounded-full bg-sky text-lg transition-colors hover:bg-sky-deep"
                >
                  ›
                </button>
              </div>
            </div>
            <ul className="grid grid-cols-6 gap-2 px-1 pt-3 pb-1">
              {slides.map((s, i) => (
                <li key={s.photo}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show photo ${i + 1}: ${s.caption.en}`}
                    aria-current={i === index}
                    className={`relative block aspect-square w-full overflow-hidden rounded-xl ring-2 transition ${i === index ? "ring-accent" : "ring-transparent opacity-70 hover:opacity-100"}`}
                  >
                    <Photo
                      name={s.photo}
                      fill
                      sizes="6rem"
                      className="h-full w-full"
                      alt=""
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Reveal>
            <p className="sticker">
              <T v={current.label} />
            </p>
          </Reveal>
          <h2
            data-fx="heading"
            id="current-title"
            className="mt-3 font-display text-display tracking-[-0.03em]"
          >
            <T
              v={current.title}
              render={(s) => (
                <SplitText
                  text={s}
                  trail={<span className="text-accent">.</span>}
                />
              )}
            />
          </h2>
          <div className="mt-6 space-y-4 text-body text-muted">
            {current.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05}>
                <p>
                  <T v={p} />
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.25}>
            <Link
              href={current.cta.href}
              className="mt-8 inline-flex rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background transition-colors duration-200 ease-entrance hover:bg-accent"
            >
              <T v={current.cta.label} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
