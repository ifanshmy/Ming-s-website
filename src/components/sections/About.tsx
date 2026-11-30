import { about } from "@/content/site";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-x-clip bg-surface-blush py-24 lg:py-36">
      <div className="mx-auto grid max-w-[90rem] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-16">
        <div className="order-2 lg:order-1 lg:col-span-5 lg:self-start lg:sticky lg:top-28">
          <Reveal>
            <div className="grid aspect-[4/5] grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
              <div className="relative row-span-2 overflow-hidden rounded-[1.5rem]">
                <Photo name={about.photos[0]} fill sizes="(min-width: 1024px) 20vw, 46vw" className="h-full w-full" />
              </div>
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <Photo name={about.photos[1]} fill sizes="(min-width: 1024px) 20vw, 46vw" className="h-full w-full" imgClassName="object-[50%_30%]" />
              </div>
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <Photo name={about.photos[2]} fill sizes="(min-width: 1024px) 20vw, 46vw" className="h-full w-full" imgClassName="object-[50%_25%]" />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow text-accent">{about.eyebrow}</p>
          </Reveal>
          <h2 id="about-title" className="mt-5 font-display text-display tracking-[-0.03em]">
            <SplitText text={about.title} trail={<span className="text-accent">.</span>} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 font-display text-2xl italic text-foreground">{about.lead}</p>
          </Reveal>
          <div className="mt-8 space-y-5 text-body text-muted">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.2 + i * 0.05}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.35}>
            <p className="mt-8 font-display text-xl italic text-accent">{about.signoff}</p>
          </Reveal>

          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-foreground/10 pt-8">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-5xl tracking-[-0.06em] sm:text-6xl">{s.value}</span>
                  <span className="mt-2 block text-sm leading-snug text-muted">{s.label}</span>
                </dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.2}>
            <div className="mt-14 rounded-[1.75rem] bg-background p-7 sm:p-9">
              <p className="eyebrow flex items-center gap-3 text-accent">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {about.now.title}
              </p>
              <p className="mt-4 text-body text-muted">{about.now.body}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
