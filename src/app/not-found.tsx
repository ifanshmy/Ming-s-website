import Link from "next/link";
import { hero, notFound } from "@/content/site";
import { T } from "@/lib/i18n";

export default function NotFound() {
  return (
    <section className="wash-hero grain">
      <div className="mx-auto max-w-[90rem] px-5 pt-36 pb-28 sm:px-8 lg:px-16 lg:pt-48">
        <p className="sticker">
          <T v={notFound.label} />
        </p>
        <h1 className="mt-4 font-display text-impact italic tracking-[-0.04em]">
          <T v={notFound.title} />
          <span className="not-italic text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-[30rem] text-lead text-muted">
          <T v={notFound.body} />
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background hover:bg-accent">
            <T v={notFound.home} />
          </Link>
          <Link href="/#work" className="rounded-full bg-surface-paper/80 px-7 py-4 text-sm font-semibold ring-1 ring-inset ring-border-muted hover:text-accent hover:ring-accent">
            <T v={hero.workCta} />
          </Link>
        </div>
      </div>
    </section>
  );
}
