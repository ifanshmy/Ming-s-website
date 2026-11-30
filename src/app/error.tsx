"use client";
import { site } from "@/content/site";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto max-w-[48rem] px-5 pt-40 pb-24 text-center sm:px-8">
      <p className="eyebrow text-accent">Something went wrong</p>
      <h1 className="mt-5 font-display text-display italic tracking-[-0.03em]">
        Oops<span className="not-italic text-accent">.</span>
      </h1>
      <p className="mt-6 text-lead text-muted">Sorry, this part of the page didn&apos;t load. Try again, or email me directly.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <button type="button" onClick={reset} className="rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background hover:bg-accent">Try again</button>
        <a href={`mailto:${site.email}`} className="rounded-full border border-foreground/20 px-7 py-4 text-sm font-semibold hover:border-accent hover:text-accent">{site.email}</a>
      </div>
    </section>
  );
}
