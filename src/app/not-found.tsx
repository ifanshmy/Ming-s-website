import Link from "next/link";
import { Photo } from "@/components/Photo";

export default function NotFound() {
  return (
    <section className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 pt-32 pb-24 sm:px-8 lg:grid-cols-12 lg:px-16 lg:pt-44">
      <div className="lg:col-span-7">
        <p className="eyebrow text-accent">404 · Page not found</p>
        <h1 className="mt-5 font-display text-impact italic tracking-[-0.04em]">
          Lost<span className="not-italic text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-[30rem] text-lead text-muted">
          I once missed a flight in Doha and found a whole city. This page doesn&apos;t exist, but there&apos;s plenty more to explore.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background hover:bg-accent">Back home</Link>
          <Link href="/#work" className="rounded-full border border-foreground/20 px-7 py-4 text-sm font-semibold hover:border-accent hover:text-accent">See my work</Link>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:col-start-9">
        <div className="arch relative aspect-[3/4]">
          <Photo name="blog-qatar-airways" fill sizes="22rem" className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
