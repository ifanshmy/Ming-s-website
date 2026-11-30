import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-surface-blush">
      <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-16 sm:px-8 lg:px-16">
        <p className="font-display text-[clamp(3rem,12vw,10rem)] italic leading-none tracking-[-0.04em]">
          {site.firstName}
          <span className="not-italic text-accent">.</span>
        </p>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-foreground/10 pt-8 text-sm">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            {site.nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-accent">{n.label}</Link></li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="hover:text-accent">{s.label}</a></li>
            ))}
          </ul>
          <p className="w-full text-muted sm:w-auto">© {new Date().getFullYear()} {site.name}. “{site.quote}”</p>
        </div>
      </div>
    </footer>
  );
}
