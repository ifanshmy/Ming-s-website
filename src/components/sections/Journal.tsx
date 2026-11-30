import Link from "next/link";
import { journal, ui } from "@/content/site";
import { T } from "@/lib/i18n";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { formatDate } from "@/lib/format";

/** Wix "My Thoughts" */
export function Journal() {
  return (
    <section
      id="journal"
      aria-labelledby="journal-title"
      className="scallop wash-butter grain py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-16">
        <Reveal>
          <p className="sticker">
            <T v={journal.label} />
          </p>
        </Reveal>
        <h2
          data-fx="heading"
          id="journal-title"
          className="mt-3 max-w-[48rem] font-display text-display tracking-[-0.03em]"
        >
          <T
            v={journal.title}
            render={(s) => (
              <SplitText
                text={s}
                trail={<span className="text-accent">.</span>}
              />
            )}
          />
        </h2>

        <ul className="mt-14 grid gap-10">
          {journal.posts.map((post) => (
            <Reveal as="li" key={post.slug}>
              <div data-fx="card">
                <Link
                  href={`/journal/${post.slug}/`}
                  className="group grid items-center gap-8 rounded-[2rem] bg-surface-paper/70 p-3 md:grid-cols-12 md:pr-10"
                >
                  <div
                    data-cursor="view"
                    className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] md:col-span-6"
                  >
                    <Photo
                      name={post.cover}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 ease-entrance group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="px-3 pb-4 md:col-span-6 md:col-start-7 md:px-0 md:pb-0 md:pl-4">
                    <p className="text-sm text-muted">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>,{" "}
                      <T v={post.readingTime} />
                    </p>
                    <h3 className="mt-3 font-display text-heading tracking-[-0.02em]">
                      {post.title}
                    </h3>
                    <p className="mt-4 text-body text-muted">
                      <T v={post.excerpt} />
                    </p>
                    <span className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors duration-200 group-hover:bg-accent">
                      <T v={ui.readStory} />
                    </span>
                  </div>
                </Link>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
