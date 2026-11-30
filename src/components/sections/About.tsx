import Link from "next/link";
import { about } from "@/content/site";
import { T } from "@/lib/i18n";
import { Snapshot } from "@/components/Snapshot";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { CountUp } from "@/components/motion/CountUp";

/** Wix "Hey, I'm Ming Hui" with the thumbs-up photo. */
export function About() {
  return (
    <section
      id="about"
      data-nav-off=""
      aria-labelledby="about-title"
      className="scallop wash-blush grain overflow-x-clip py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-16">
        <div className="order-2 mx-auto w-full max-w-[32rem] lg:order-1 lg:col-span-5 lg:mx-0">
          <Reveal>
            <Snapshot
              name={about.photo}
              tilt={-3}
              tape="mint"
              aspect="3/4"
              sizes="(min-width: 1024px) 34vw, 90vw"
              imgClassName="object-[50%_20%]"
              caption={<T v={about.signoff} />}
            />
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6 lg:pl-6">
          <Reveal>
            <p className="sticker">
              <T v={about.label} />
            </p>
          </Reveal>
          <h2
            data-fx="heading"
            id="about-title"
            className="mt-3 font-display text-display tracking-[-0.03em]"
          >
            <T
              v={about.title}
              render={(s) => (
                <SplitText
                  text={s}
                  trail={<span className="text-accent">.</span>}
                />
              )}
            />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-5 font-display text-2xl italic">
              <T v={about.lead} />
            </p>
          </Reveal>
          <div className="mt-7 max-w-[40rem] space-y-4 text-body text-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.2 + i * 0.05}>
                <p data-fx="words">
                  <T v={p} />
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <dl
              data-fx="card"
              className="mt-10 grid max-w-[40rem] grid-cols-3 gap-3"
            >
              {about.stats.map((s, i) => (
                <div
                  key={s.label.en}
                  className={`flex flex-col-reverse rounded-[1.25rem] p-4 sm:p-5 ${["glass", "bg-lilac", "bg-mint"][i % 3]}`}
                >
                  <dt className="mt-1 text-xs font-medium leading-snug text-muted sm:text-sm">
                    <T v={s.label} />
                  </dt>
                  <dd className="font-display text-4xl tracking-[-0.04em] sm:text-5xl">
                    <CountUp to={Number(s.value)} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.25}>
            <Link
              href={about.cta.href}
              className="mt-9 inline-flex rounded-full bg-surface-paper px-7 py-4 text-sm font-semibold ring-1 ring-inset ring-border-muted transition-colors duration-200 ease-entrance hover:text-accent hover:ring-accent"
            >
              <T v={about.cta.label} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
