import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { caseStudies } from "@/content/work";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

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
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { images: [`${p.cover ? `/photos/${p.cover}-1600.webp` : ""}`] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const Body = caseStudies[slug];

  return (
    <article>
      <header className="mx-auto max-w-[90rem] px-5 pt-32 pb-14 sm:px-8 lg:px-16 lg:pt-44">
        <Reveal>
          <Link href="/#work" className="text-sm font-semibold text-muted hover:text-accent">← All work</Link>
          <p className="eyebrow mt-10 text-accent">{p.kicker} · {p.year}</p>
        </Reveal>
        <h1 className="mt-5 max-w-[60rem] font-display text-display tracking-[-0.03em]">
          <SplitText text={p.title} trail={<span className="text-accent">.</span>} />
        </h1>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Reveal delay={0.2} className="lg:col-span-6">
            <p className="text-lead text-muted">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full bg-surface-blush px-3 py-1 text-xs font-semibold">{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3} className="lg:col-span-5 lg:col-start-8">
            <dl className="grid grid-cols-2 gap-6 border-t border-border-muted pt-6">
              <div className="col-span-2 flex flex-col-reverse">
                <dt className="eyebrow mt-1 text-muted">My role</dt>
                <dd className="font-semibold">{p.role}</dd>
              </div>
              {p.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-muted">{m.label}</dt>
                  <dd className="font-display text-4xl tracking-[-0.05em]">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      <Reveal className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-16">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-surface-lilac">
          <Photo name={p.cover} fill priority sizes="(min-width: 1440px) 84rem, 100vw" className="h-full w-full !bg-surface-lilac" imgClassName={p.slug === "snapwatt" ? "" : "!object-contain p-6 sm:p-10"} />
        </div>
      </Reveal>

      <div className="prose-case mx-auto max-w-[45rem] px-5 py-20 sm:px-8">
        <Body />
      </div>

      <nav aria-label="Next project" className="bg-surface-blush">
        <Link href={`/work/${next.slug}/`} className="group mx-auto flex max-w-[90rem] flex-wrap items-end justify-between gap-6 px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
          <span>
            <span className="eyebrow text-accent">Next project</span>
            <span className="mt-4 block font-display text-display italic tracking-[-0.03em] transition-colors duration-150 ease-entrance group-hover:text-accent">
              {next.title}
            </span>
          </span>
          <span aria-hidden className="font-display text-display transition-transform duration-[250ms] ease-plate group-hover:translate-x-3">→</span>
        </Link>
      </nav>
    </article>
  );
}
