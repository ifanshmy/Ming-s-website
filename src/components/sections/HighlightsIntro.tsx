import { highlights } from "@/content/site";
import { T } from "@/lib/i18n";
import { Snapshot } from "@/components/Snapshot";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

/** Wix "My Highlights": the tea-hills photo with the welcome text. The 12 moments follow in <Highlights>. */
export function HighlightsIntro() {
  return (
    <section
      id="highlights"
      aria-labelledby="hl-title"
      className="scallop wash-mint grain overflow-x-clip py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="sticker">
              <T v={highlights.label} />
            </p>
          </Reveal>
          <h2
            data-fx="heading"
            id="hl-title"
            className="mt-3 font-display text-display tracking-[-0.03em]"
          >
            <T
              v={highlights.title}
              render={(s) => (
                <SplitText
                  text={s}
                  trail={<span className="text-accent">.</span>}
                />
              )}
            />
          </h2>
          <Reveal delay={0.2}>
            <p
              data-fx="words"
              className="mt-7 max-w-[38rem] text-lead text-muted"
            >
              <T v={highlights.intro} />
            </p>
          </Reveal>
        </div>
        <div className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:col-start-9">
          <Reveal delay={0.2}>
            <Snapshot
              name={highlights.photo}
              tilt={3}
              tape="butter"
              aspect="4/5"
              sizes="(min-width: 1024px) 24vw, 80vw"
              imgClassName="object-[50%_35%]"
              caption={<T v={highlights.photoCaption} />}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
