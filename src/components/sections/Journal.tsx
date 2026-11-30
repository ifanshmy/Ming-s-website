import Link from "next/link";
import { journal } from "@/content/site";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { formatDate } from "@/lib/format";

export function Journal() {
  return (
    <section id="journal" aria-labelledby="journal-title" className="py-24 lg:py-36">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-16">
        <Reveal>
          <p className="eyebrow text-accent">{journal.eyebrow}</p>
        </Reveal>
        <h2 id="journal-title" className="mt-5 max-w-[48rem] font-display text-display tracking-[-0.03em]">
          <SplitText text={journal.title} trail={<span className="text-accent">.</span>} />
        </h2>

        <ul className="mt-14 grid gap-10">
          {journal.posts.map((post) => (
            <Reveal as="li" key={post.slug}>
              <Link href={`/journal/${post.slug}/`} className="group grid items-center gap-8 border-t border-border-muted pt-10 md:grid-cols-12">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] md:col-span-6">
                  <Photo
                    name={post.cover}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-entrance group-hover:scale-[1.04]"
                  />
                </div>
                <div className="md:col-span-5 md:col-start-8">
                  <p className="text-sm text-muted">
                    <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
                  </p>
                  <h3 className="mt-3 font-display text-heading tracking-[-0.02em] transition-colors duration-150 ease-entrance group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-body text-muted">{post.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                    Read the story
                    <span aria-hidden className="transition-transform duration-[250ms] ease-plate group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
