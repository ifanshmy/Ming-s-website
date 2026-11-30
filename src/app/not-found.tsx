import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wash-hero grain">
      <div className="mx-auto max-w-[90rem] px-5 pt-36 pb-28 sm:px-8 lg:px-16 lg:pt-48">
        <p className="sticker">Page not found</p>
        <h1 className="mt-6 font-display text-impact italic tracking-[-0.04em]">
          Lost<span className="not-italic text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-[30rem] text-lead text-muted">
          I once missed a flight in Doha and found a whole city. This page doesn&apos;t exist, but there&apos;s plenty more to explore.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background hover:bg-accent">Back home</Link>
          <Link href="/#work" className="rounded-full bg-surface-paper/80 px-7 py-4 text-sm font-semibold ring-1 ring-inset ring-border-muted hover:text-accent hover:ring-accent">See my work</Link>
        </div>
      </div>
    </section>
  );
}
