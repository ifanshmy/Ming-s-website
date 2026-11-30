import Link from "next/link";
import { projects, work } from "@/content/site";
import { T } from "@/lib/i18n";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Tilt } from "@/components/motion/Tilt";

const tintBg = {
  sky: "bg-sky",
  mint: "bg-mint",
  butter: "bg-butter",
  lilac: "bg-lilac",
  blush: "bg-blush",
} as const;

/** Wix "Course Project": three cards, each in its own pastel. */
export function Work() {
  const course = projects.slice(1);
  return (
    <section
      id="work"
      data-nav-off=""
      aria-labelledby="work-title"
      className="scallop bg-background py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="sticker">
                <T v={work.label} />
              </p>
            </Reveal>
            <h2
              data-fx="heading"
              id="work-title"
              className="mt-3 font-display text-display tracking-[-0.03em]"
            >
              <T
                v={work.title}
                render={(s) => (
                  <SplitText
                    text={s}
                    trail={<span className="text-accent">.</span>}
                  />
                )}
              />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-[24rem] text-body text-muted">
              <T v={work.intro} />
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {course.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08}>
              <div data-fx="card" className="h-full">
                <Tilt>
                  <Link
                    href={`/work/${p.slug}/`}
                    data-cursor="view"
                    className={`group flex h-full flex-col rounded-[2rem] p-3 shadow-snap ${tintBg[p.tint]}`}
                  >
                    <div
                      className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] ${p.coverFit === "contain" ? "bg-surface-paper" : ""}`}
                    >
                      <Photo
                        name={p.cover}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className={`h-full w-full ${p.coverFit === "contain" ? "!bg-transparent" : ""}`}
                        imgClassName={`transition-transform duration-700 ease-entrance group-hover:scale-[1.04] ${p.coverFit === "contain" ? "!object-contain p-5" : ""}`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-3 pt-6 pb-4">
                      <p className="text-sm font-semibold text-accent">
                        <T v={p.kicker} />
                      </p>
                      <h3 className="mt-2 font-display text-2xl tracking-[-0.02em]">
                        {p.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        <T v={p.summary} />
                      </p>
                      <p className="mt-auto pt-6">
                        <span className="glass inline-flex rounded-full px-3 py-1.5 text-xs font-semibold">
                          <T v={p.metrics[0].label} />:{" "}
                          <T v={p.metrics[0].value} />
                        </span>
                      </p>
                    </div>
                  </Link>
                </Tilt>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
