import Link from "next/link";
import { hero, site } from "@/content/site";
import { Snapshot } from "@/components/Snapshot";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { ContourCanvas } from "./ContourCanvas";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="wash-hero grain relative overflow-x-clip pt-28 pb-20 short:pt-24 lg:pt-36 lg:pb-28">
      <ContourCanvas className="opacity-80 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />

      <div className="relative mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="sticker" style={{ "--sticker-dot": "var(--mint-deep)" } as React.CSSProperties}>
              {hero.label}
            </p>
          </Reveal>

          <h1 id="hero-title" className="mt-7 font-display text-impact tracking-[-0.035em]">
            <SplitText text="Wong" by="letters" className="block font-normal" delay={0.1} />
            <span className="block italic">
              <SplitText text={site.firstName} by="letters" delay={0.25} trail={<span className="not-italic text-accent">.</span>} />
            </span>
          </h1>

          <Reveal delay={0.55}>
            <p className="mt-8 max-w-[34rem] text-lead text-muted">{hero.intro}</p>
          </Reveal>

          <Reveal delay={0.7} className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/#work"
              className="rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background transition-colors duration-200 ease-entrance hover:bg-accent"
            >
              See my work
            </Link>
            <Link
              href="/#contact"
              className="rounded-full bg-surface-paper/80 px-7 py-4 text-sm font-semibold ring-1 ring-inset ring-border-muted transition-colors duration-200 ease-entrance hover:text-accent hover:ring-accent"
            >
              Say hello
            </Link>
          </Reveal>

          <Reveal delay={0.85}>
            <ul className="mt-14 flex flex-wrap gap-3">
              {hero.proof.map((p, i) => (
                <li key={p.label} className={`rounded-[1.25rem] px-5 py-4 ${["bg-butter", "bg-blush", "bg-sky"][i % 3]}`}>
                  <span className="block font-display text-3xl italic tracking-tight">{p.value}</span>
                  <span className="mt-1 block text-xs font-medium text-muted">{p.label}</span>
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
              caption={<>“{site.quote}”</>}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
