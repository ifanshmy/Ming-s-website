import Link from "next/link";
import { hero, site } from "@/content/site";
import { T } from "@/lib/i18n";
import { Snapshot } from "@/components/Snapshot";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { ContourCanvas } from "./ContourCanvas";
import { ProximityName } from "./ProximityName";

const icons = {
  trophy: (
    <path d="M8 4h8v4a4 4 0 0 1-8 0V4Zm0 1H5v1.5A2.5 2.5 0 0 0 7.5 9H8m8-4h3v1.5A2.5 2.5 0 0 1 16.5 9H16M12 12v4m-3.5 4h7l-.8-4H9.3l-.8 4Z" />
  ),
  medal: (
    <path d="M8 3h3l1 4m4-4h-3l-1 4m0 0a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 3.2.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3.9-1.9Z" />
  ),
  globe: (
    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c2.5 2.4 3.8 5.4 3.8 9s-1.3 6.6-3.8 9m0-18C9.5 5.4 8.2 8.4 8.2 12s1.3 6.6 3.8 9M3.5 9h17m-17 6h17" />
  ),
};
const iconBg = ["bg-butter", "bg-blush", "bg-sky"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="wash-hero grain relative overflow-x-clip pt-32 pb-24 short:pt-24 lg:pt-40 lg:pb-32">
      <ProximityName targetId="hero-title" />
      <ContourCanvas className="opacity-70 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />

      <div className="relative mx-auto grid max-w-[90rem] items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="sticker">
              <T v={hero.label} />
            </p>
          </Reveal>

          <h1 id="hero-title" className="mt-4 font-display text-impact tracking-[-0.035em]">
            <SplitText text="Wong" by="letters" className="block" unitClassName="morph" delay={0.1} />
            <span className="block italic">
              <SplitText text={site.firstName} by="letters" unitClassName="morph" delay={0.25} trail={<span className="not-italic text-accent">.</span>} />
            </span>
          </h1>

          <Reveal delay={0.55}>
            <p className="mt-8 max-w-[34rem] text-lead text-muted">
              <T v={hero.intro} />
            </p>
          </Reveal>

          <Reveal delay={0.7} className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/#work"
              className="rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background shadow-snap transition duration-200 ease-entrance hover:-translate-y-0.5 hover:bg-accent"
            >
              <T v={hero.workCta} />
            </Link>
            <Link href="/#contact" className="glass rounded-full px-7 py-4 text-sm font-semibold transition duration-200 ease-entrance hover:-translate-y-0.5 hover:text-accent">
              <T v={hero.helloCta} />
            </Link>
          </Reveal>

          {/* Achievements: frosted glass cards */}
          <Reveal delay={0.85}>
            <ul className="mt-12 grid max-w-[36rem] grid-cols-1 gap-3 sm:grid-cols-3">
              {hero.proof.map((p, i) => (
                <li key={p.label.en} className="glass flex items-center gap-3 rounded-[1.25rem] p-3 sm:flex-col sm:items-start sm:p-4">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${iconBg[i]}`}>
                    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {icons[p.icon]}
                    </svg>
                  </span>
                  <span>
                    <span className="block font-display text-lg leading-tight">
                      <T v={p.value} />
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">
                      <T v={p.label} />
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:col-span-6 lg:mx-0 lg:ml-auto lg:pl-6">
          <Reveal delay={0.3} distance="2rem">
            <Snapshot
              name={hero.photo}
              priority
              tilt={2}
              tape="blush"
              aspect="4/5"
              sizes="(min-width: 1024px) 40vw, 92vw"
              imgClassName="object-[50%_25%]"
              alt="Wong Ming Hui smiling in a floral baju kebaya on campus"
              caption={
                <>
                  “<T v={site.quote} />”
                </>
              }
            />
          </Reveal>
          {/* Floating glass badge */}
          <Reveal delay={1} className="absolute -left-2 bottom-24 z-10 sm:-left-10">
            <div className="wander glass flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="relative flex h-2.5 w-2.5" aria-hidden>
                <span className="absolute inline-flex h-full w-full rounded-full bg-mint-deep opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint-deep ring-2 ring-surface-paper" />
              </span>
              <span>
                <span className="block text-[0.7rem] font-semibold text-muted">
                  <T v={hero.now.label} />
                </span>
                <span className="block text-sm font-semibold">
                  <T v={hero.now.text} />
                </span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
