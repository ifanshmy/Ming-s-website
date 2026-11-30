import Link from "next/link";
import { hero, site } from "@/content/site";
import { T } from "@/lib/i18n";
import { Snapshot } from "@/components/Snapshot";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { ContourCanvas } from "./ContourCanvas";

const stamps = [
  { bg: "var(--butter)", ink: "text-foreground", tilt: -8 },
  { bg: "var(--blush)", ink: "text-accent", tilt: 5 },
  { bg: "var(--sky)", ink: "text-muted", tilt: -3 },
];

export function Hero() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="wash-hero grain relative overflow-x-clip pt-28 pb-24 short:pt-24 lg:pt-36 lg:pb-32"
      >
        <ContourCanvas className="opacity-80 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />

        <div className="relative mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="sticker">
                <T v={hero.label} />
              </p>
            </Reveal>

            <h1
              id="hero-title"
              className="mt-4 font-display text-impact tracking-[-0.035em]"
            >
              <SplitText
                text="Wong"
                by="letters"
                className="block font-normal"
                delay={0.1}
              />
              <span className="block italic">
                <SplitText
                  text={site.firstName}
                  by="letters"
                  delay={0.25}
                  trail={<span className="not-italic text-accent">.</span>}
                />
              </span>
            </h1>

            <Reveal delay={0.55}>
              <p className="mt-8 max-w-[34rem] text-lead text-muted">
                <T v={hero.intro} />
              </p>
            </Reveal>

            <Reveal
              delay={0.7}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/#work"
                className="rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background transition-colors duration-200 ease-entrance hover:bg-accent"
              >
                <T v={hero.workCta} />
              </Link>
              <Link
                href="/#contact"
                className="rounded-full bg-surface-paper/80 px-7 py-4 text-sm font-semibold ring-1 ring-inset ring-border-muted transition-colors duration-200 ease-entrance hover:text-accent hover:ring-accent"
              >
                <T v={hero.helloCta} />
              </Link>
            </Reveal>

            {/* Achievements as passport stamps */}
            <Reveal delay={0.85}>
              <ul className="mt-14 flex flex-wrap gap-3 sm:gap-6">
                {hero.proof.map((p, i) => (
                  <li
                    key={p.label.en}
                    className={`stamp ${stamps[i].ink}`}
                    style={
                      {
                        "--stamp-bg": stamps[i].bg,
                        "--tilt": `${stamps[i].tilt}deg`,
                      } as React.CSSProperties
                    }
                  >
                    <span className="block font-display text-xl italic leading-none sm:text-3xl">
                      <T v={p.value} />
                    </span>
                    <span className="mt-1.5 block text-[0.6rem] font-semibold leading-tight sm:mt-2 sm:text-[0.7rem]">
                      <T v={p.label} />
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="mx-auto w-full max-w-[26rem] lg:col-span-5 lg:mx-0 lg:ml-auto">
            <Reveal delay={0.3} distance="2rem">
              <Snapshot
                name={hero.photo}
                priority
                tilt={2.5}
                tape="blush"
                aspect="4/5"
                sizes="(min-width: 1024px) 30vw, 88vw"
                imgClassName="object-[50%_25%]"
                alt="Wong Ming Hui smiling in a floral baju kebaya on campus"
                caption={
                  <>
                    “<T v={site.quote} />”
                  </>
                }
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Washi-tape ribbon */}
      <div aria-hidden className="relative z-10 -my-5 overflow-x-clip">
        <div className="ribbon -mx-4 -rotate-[1.2deg] bg-butter-deep/90 py-3 shadow-snap">
          <div className="ribbon-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {[...hero.ribbon, ...hero.ribbon].map((w, i) => (
                  <span
                    key={i}
                    className="flex items-center whitespace-nowrap font-display text-lg italic"
                  >
                    <span className="px-5">
                      <T v={w} />
                    </span>
                    <span className="text-accent">✿</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
