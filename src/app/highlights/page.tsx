import type { Metadata } from "next";
import { highlights } from "@/content/site";
import { Highlights } from "@/components/sections/Highlights";
import { Snapshot } from "@/components/Snapshot";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

export const metadata: Metadata = {
  title: "Highlights",
  description: highlights.intro,
  alternates: { canonical: "/highlights/" },
};

/** Wix "My Highlights": the tea-hills photo with the intro, then the 12 moments. */
export default function HighlightsPage() {
  return (
    <>
      <section aria-labelledby="hl-page-title" className="wash-mint grain overflow-x-clip pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="sticker" style={{ "--sticker-dot": "var(--mint-deep)" } as React.CSSProperties}>{highlights.label}</p>
            </Reveal>
            <h1 id="hl-page-title" className="mt-6 font-display text-display tracking-[-0.03em]">
              <SplitText text={highlights.title} trail={<span className="text-accent">.</span>} />
            </h1>
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-[38rem] text-lead text-muted">{highlights.intro}</p>
            </Reveal>
          </div>
          <div className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.2}>
              <Snapshot name={highlights.photo} priority tilt={3} tape="butter" aspect="4/5" sizes="(min-width: 1024px) 24vw, 80vw" imgClassName="object-[50%_35%]" caption="Tea hills, camera in hand" />
            </Reveal>
          </div>
        </div>
      </section>
      <Highlights />
    </>
  );
}
