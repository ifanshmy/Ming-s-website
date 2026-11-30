import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { journal, site, ui } from "@/content/site";
import { T } from "@/lib/i18n";
import { posts } from "@/content/journal";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { formatDate } from "@/lib/format";

export const dynamicParams = false;
export function generateStaticParams() {
  return journal.posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = journal.posts.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt.en,
    alternates: { canonical: `/journal/${p.slug}/` },
    openGraph: { type: "article", images: [`/photos/${p.cover}-1600.webp`] },
  };
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = journal.posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const Body = posts[slug];

  return (
    <article>
      <header className="mx-auto max-w-[56rem] px-5 pt-32 pb-12 text-center sm:px-8 lg:pt-44">
        <Reveal>
          <Link href="/#journal" className="text-sm font-semibold text-muted hover:text-accent"><T v={ui.backHome} /></Link>
          <p className="mt-10 text-sm text-muted">
            By {site.name}, <time dateTime={post.date}>{formatDate(post.date)}</time>. <T v={post.readingTime} />
          </p>
          <p className="lang-note mt-2 text-sm italic text-muted">
            <T v={ui.englishOnly} />
          </p>
        </Reveal>
        <h1 className="mt-5 font-display text-display tracking-[-0.03em]">
          <SplitText text={post.title} className="justify-center" />
        </h1>
      </header>
      <Reveal className="mx-auto max-w-[72rem] px-5 sm:px-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem]">
          <Photo name={post.cover} fill priority sizes="(min-width: 1152px) 72rem, 100vw" className="h-full w-full" />
        </div>
      </Reveal>
      <div className="prose-case mx-auto max-w-[42rem] px-5 py-20 text-lg sm:px-8 [&>p:first-child]:font-display [&>p:first-child]:text-2xl [&>p:first-child]:italic [&>p:first-child]:text-foreground">
        <Body />
      </div>
    </article>
  );
}
