"use client";
import { useLenis } from "lenis/react";
import { useRef, useState } from "react";
import { lens, ui } from "@/content/site";
import { photos } from "@/content/photos";
import { T } from "@/lib/i18n";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

/** Wix "Through My Eyes": a masonry wall that opens a full-screen lightbox (native <dialog>). */
export function Lens() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const lenis = useLenis();
  const items = lens.items;
  const current = items[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
    lenis?.stop();
  };
  const close = () => dialog.current?.close();
  const step = (d: number) =>
    setIndex((i) => (i + d + items.length) % items.length);

  return (
    <section
      id="lens"
      aria-labelledby="lens-title"
      className="scallop wash-light grain py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="sticker">
                <T v={lens.label} />
              </p>
            </Reveal>
            <h2
              data-fx="heading"
              id="lens-title"
              className="mt-3 font-display text-display tracking-[-0.03em]"
            >
              <T
                v={lens.title}
                render={(s) => (
                  <SplitText
                    text={s}
                    trail={<span className="text-accent">.</span>}
                  />
                )}
              />
            </h2>
          </div>
          <Reveal
            delay={0.2}
            className="lg:col-span-4 lg:col-start-9 lg:self-end"
          >
            <p className="text-body text-muted">
              <T v={lens.intro} />
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 columns-2 gap-4 sm:gap-6 lg:columns-3">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.photo}
              delay={(i % 3) * 0.06}
              className="mb-4 break-inside-avoid sm:mb-6"
            >
              <div data-fx="drift" data-speed={[0.25, 0.6, 0.4][i % 3]}>
                <button
                  type="button"
                  onClick={() => open(i)}
                  data-cursor="view"
                  className="group relative block w-full overflow-hidden rounded-[1.25rem] text-left"
                  aria-label={`Open photo: ${item.place.en}`}
                >
                  <Photo
                    name={item.photo}
                    sizes="(min-width: 1024px) 28vw, 45vw"
                    imgClassName="transition-transform duration-700 ease-entrance group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-background/95 px-3 py-1.5 text-xs font-semibold text-foreground opacity-0 transition duration-300 ease-entrance group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <T v={item.place} />
                  </span>
                </button>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => lenis?.start()}
        onClick={(e) => e.target === dialog.current && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label="Photo viewer"
        className="m-auto max-h-[92vh] w-[min(92vw,70rem)] overflow-visible bg-transparent p-0 text-on-dark backdrop:backdrop-blur-sm"
      >
        <figure className="flex flex-col items-center">
          <div
            className="relative w-full"
            style={{
              aspectRatio: `${photos[current.photo].width} / ${photos[current.photo].height}`,
              maxHeight: "78vh",
            }}
          >
            <Photo
              key={current.photo}
              name={current.photo}
              fill
              sizes="92vw"
              className="mx-auto h-full w-full rounded-2xl !bg-transparent"
              imgClassName="!object-contain"
            />
          </div>
          <figcaption className="mt-4 flex w-full items-center justify-between gap-4">
            <span className="font-display text-xl italic">
              <T v={current.place} />
            </span>
            <span className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                className="rounded-full border border-on-dark/40 px-4 py-2 text-sm hover:border-accent-soft hover:text-accent-soft"
                aria-label="Previous photo"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="rounded-full border border-on-dark/40 px-4 py-2 text-sm hover:border-accent-soft hover:text-accent-soft"
                aria-label="Next photo"
              >
                ›
              </button>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="rounded-full bg-on-dark px-4 py-2 text-sm font-semibold text-foreground hover:bg-accent-soft"
              >
                <T v={ui.close} />
              </button>
            </span>
          </figcaption>
        </figure>
      </dialog>
    </section>
  );
}
