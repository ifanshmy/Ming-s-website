import Link from "next/link";
import { hero, site } from "@/content/site";
import { Photo } from "@/components/Photo";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { ContourCanvas } from "./ContourCanvas";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip pt-28 pb-16 short:pt-24 lg:pt-36 lg:pb-24">
      <ContourCanvas className="opacity-70 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />

      <div className="relative mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-16">
        <div className="lg:col-span-7 lg:pt-10">
          <Reveal>
            <p className="eyebrow text-accent">{hero.eyebrow}</p>
          </Reveal>

          <h1 id="hero-title" className="mt-6 font-display text-impact tracking-[-0.035em]">
            <SplitText text="Wong" by="letters" className="block font-light" delay={0.1} />
            <span className="block italic">
              <SplitText text={site.firstName} by="letters" delay={0.25} />
              <span className="text-accent not-italic">.</span>
            </span>
          </h1>

          <Reveal delay={0.55}>
            <p className="mt-8 max-w-[34rem] text-lead text-muted">
              {site.role} at UKM. {site.positioning}
            </p>
          </Reveal>

          <Reveal delay={0.7} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/#work"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-[250ms] ease-plate group-hover:scale-x-100" aria-hidden />
              <span className="relative">See my work</span>
              <span className="relative transition-transform duration-[250ms] ease-plate group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full border border-foreground/20 px-7 py-4 text-sm font-semibold transition-colors duration-150 ease-entrance hover:border-accent hover:text-accent"
            >
              Say hello
            </Link>
          </Reveal>

          <Reveal delay={0.85}>
            <dl className="mt-14 grid max-w-[36rem] grid-cols-3 gap-4 border-t border-border-muted pt-6">
              {hero.proof.map((p) => (
                <div key={p.label}>
                  <dt className="sr-only">{p.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl italic tracking-tight sm:text-4xl">{p.value}</span>
                    <span className="mt-1 block text-xs leading-snug text-muted">{p.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mx-auto w-full max-w-[28rem] lg:col-span-5 lg:col-start-8 lg:mx-0 lg:max-w-none">
          <Reveal delay={0.3} distance="2rem">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface-blush">
                <Photo
                  name={hero.portrait}
                  fill
                  priority
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  className="h-full w-full"
                  imgClassName="object-[50%_18%]"
                  alt="Portrait of Wong Ming Hui"
                />
              </div>
              <figcaption className="mt-5 flex items-baseline justify-between gap-6 border-t border-border-muted pt-4">
                <span className="font-display text-lg italic leading-snug">“{site.quote}”</span>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{site.location}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
