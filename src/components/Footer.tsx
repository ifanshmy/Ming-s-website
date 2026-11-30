import Link from "next/link";
import { site } from "@/content/site";
import { T } from "@/lib/i18n";
import { SocialIcon } from "@/components/SocialIcon";

export function Footer() {
  return (
    <footer className="wash-lilac">
      <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-16 sm:px-8 lg:px-16">
        <p className="font-display text-[clamp(2.75rem,9vw,8rem)] italic leading-none tracking-[-0.04em]">
          {site.brand}
          <span className="not-italic text-accent">.</span>
        </p>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-foreground/10 pt-8 text-sm">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-accent">
                  <T v={n.label} />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="glass grid h-11 w-11 place-items-center rounded-full transition duration-200 ease-entrance hover:-translate-y-0.5 hover:text-accent"
                >
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
          <p className="w-full text-muted sm:w-auto">
            © {new Date().getFullYear()} {site.name}. “<T v={site.quote} />”
          </p>
        </div>
      </div>
    </footer>
  );
}
