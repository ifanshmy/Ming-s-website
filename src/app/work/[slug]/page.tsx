import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, ui } from "@/content/site";
import { T } from "@/lib/i18n";
import { caseStudies } from "@/content/work";
import { Photo } from "@/components/Photo";
import { photos } from "@/content/photos";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

const tintBg = {
  sky: "bg-sky",
  mint: "bg-mint",
  butter: "bg-butter",
  lilac: "bg-lilac",
  blush: "bg-blush",
} as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary.en,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { images: [`/photos/${p.cover}-1600.webp`] },
  };
}

/**
 * Layout: one 12-column grid shared by the header, cover and body, so every
 * left edge lines up. Sidebar (cols 1-3, sticky) holds the facts; the story
 * column (cols 4-12) holds text at a readable width and full-width images.
 */
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const Body = caseStudies[slug];
  const contain = p.coverFit === "contain";

  return (
    <>
      <article className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-16">
        <header className="pt-28 pb-12 lg:pt-40 lg:pb-16">
          <Reveal>
            <Link
              href={p.slug === "snapwatt" ? "/#projects" : "/#work"}
              className="flex w-fit text-sm font-semibold text-muted hover:text-accent"
            >
              <T v={ui.backHome} />
            </Link>
            <p
              className="sticker mt-10"
              style={
                {
                  "--sticker-dot": `var(--${p.tint}-deep)`,
                } as React.CSSProperties
              }
            >
              <T v={p.kicker} />, {p.year}
            </p>
          </Reveal>
          <h1 className="mt-5 max-w-[56rem] font-display text-display tracking-[-0.03em]">
            <SplitText
              text={p.title}
              trail={<span className="text-accent">.</span>}
            />
          </h1>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-[42rem] text-lead text-muted">
              <T v={p.summary} />
            </p>
          </Reveal>
        </header>

        <Reveal>
          <div
            style={{
              aspectRatio: Math.max(
                16 / 9,
                photos[p.cover].width / photos[p.cover].height,
              ),
            }}
            className={`relative overflow-hidden rounded-[2rem] ${
              contain
                ? "bg-surface-paper ring-1 ring-inset ring-border-muted"
                : ""
            }`}
          >
            <Photo
              name={p.cover}
              fill
              priority
              sizes="(min-width: 1440px) 84rem, 100vw"
              className={`h-full w-full ${contain ? "!bg-transparent" : ""}`}
              imgClassName={contain ? "!object-contain p-6 sm:p-12" : ""}
            />
          </div>
        </Reveal>

        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <aside className="lg:col-span-3" aria-label="Project facts">
            <dl
              className={`grid grid-cols-2 gap-x-6 gap-y-5 rounded-[1.5rem] p-6 ${tintBg[p.tint]} sm:grid-cols-3 lg:sticky lg:top-28 lg:grid-cols-1`}
            >
              <div className="col-span-2 sm:col-span-3 lg:col-span-1">
                <dt className="text-sm font-semibold text-accent">
                  <T v={ui.myRole} />
                </dt>
                <dd className="mt-2 text-sm font-semibold leading-snug">
                  <T v={p.role} />
                </dd>
              </div>
              {p.metrics.map((m) => (
                <div
                  key={m.label.en}
                  className="flex flex-col-reverse border-t border-foreground/10 pt-5"
                >
                  <dt className="mt-1 text-xs leading-snug text-muted">
                    <T v={m.label} />
                  </dt>
                  <dd className="font-display text-3xl tracking-[-0.05em]">
                    <T v={m.value} />
                  </dd>
                </div>
              ))}
              <div className="col-span-2 border-t border-foreground/10 pt-5 sm:col-span-3 lg:col-span-1">
                <dt className="text-sm font-semibold text-accent">
                  <T v={ui.builtWith} />
                </dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-surface-paper/80 px-3 py-1 text-xs font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>

          <div className="prose-case lg:col-span-9 lg:pl-8">
            <p className="lang-note !mt-0 mb-6 text-sm italic text-muted">
              <T v={ui.englishOnly} />
            </p>
            <Body />
          </div>
        </div>
      </article>

      <nav aria-label="Next project" className="wash-lilac grain">
        <Link
          href={`/work/${next.slug}/`}
          className="group mx-auto flex max-w-[90rem] flex-wrap items-end justify-between gap-6 px-5 py-16 sm:px-8 lg:px-16 lg:py-24"
        >
          <span>
            <span className="sticker">
              <T v={ui.nextProject} />
            </span>
            <span className="mt-4 block font-display text-display italic tracking-[-0.03em] transition-colors duration-150 ease-entrance group-hover:text-accent">
              {next.title}
            </span>
          </span>
          <span
            aria-hidden
            className="font-display text-display transition-transform duration-[250ms] ease-plate group-hover:translate-x-3"
          >
            →
          </span>
        </Link>
      </nav>
    </>
  );
}
