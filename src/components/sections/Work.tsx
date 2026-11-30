import Link from "next/link";
import { projects } from "@/content/site";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

export function Work() {
  const [featured, ...rest] = projects;
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 lg:py-36">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="eyebrow text-accent">Selected work</p>
            </Reveal>
            <h2 id="work-title" className="mt-5 font-display text-display tracking-[-0.03em]">
              <SplitText text="Things I've built" trail={<span className="text-accent">.</span>} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-[26rem] text-body text-muted">
              Circuits, CAD and cloud. Each project opens into a case study with the problem, my part and the results.
            </p>
          </Reveal>
        </div>

        {/* Featured project */}
        <Reveal className="mt-16">
          <Link
            href={`/work/${featured.slug}/`}
            className="group grid overflow-hidden rounded-[2rem] bg-surface-lilac lg:grid-cols-12"
          >
            <div className="relative aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]">
              <Photo
                name={featured.cover}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-full w-full"
                imgClassName="transition-transform duration-700 ease-entrance group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <div>
                <p className="eyebrow text-accent">
                  Featured · {featured.year}
                </p>
                <h3 className="mt-4 font-display text-heading tracking-[-0.02em] transition-colors duration-150 ease-entrance group-hover:text-accent">
                  {featured.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-muted">{featured.kicker}</p>
                <p className="mt-6 text-body text-muted">{featured.summary}</p>
              </div>
              <div>
                <dl className="grid grid-cols-3 gap-4 border-t border-foreground/10 pt-6">
                  {featured.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse">
                      <dt className="mt-1 text-xs leading-snug text-muted">{m.label}</dt>
                      <dd className="font-display text-3xl tracking-[-0.05em]">{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                  Read the case study
                  <span aria-hidden className="transition-transform duration-[250ms] ease-plate group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Other projects - hovering one dims the rest */}
        <ul className="group/list mt-8 grid gap-8 md:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08} className="transition-opacity duration-300 ease-entrance group-hover/list:opacity-40 hover:!opacity-100 focus-within:!opacity-100">
              <Link href={`/work/${p.slug}/`} className="group block">
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] ${
                    p.coverFit === "contain" ? "bg-surface-paper ring-1 ring-inset ring-border-muted" : ""
                  }`}
                >
                  <Photo
                    name={p.cover}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className={`h-full w-full ${p.coverFit === "contain" ? "!bg-transparent" : ""}`}
                    imgClassName={`transition-transform duration-700 ease-entrance group-hover:scale-[1.04] ${
                      p.coverFit === "contain" ? "!object-contain p-5" : ""
                    }`}
                  />
                </div>
                <p className="eyebrow mt-6 text-accent">{p.kicker}</p>
                <h3 className="mt-2 font-display text-2xl tracking-[-0.02em] transition-colors duration-150 ease-entrance group-hover:text-accent">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
                <p className="mt-5 inline-flex rounded-full bg-surface-blush px-3 py-1 text-xs font-semibold">
                  {p.metrics[0].value} · {p.metrics[0].label}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
