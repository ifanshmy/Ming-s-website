"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { site, ui } from "@/content/site";
import { T } from "@/lib/i18n";
import { LangSwitch, SoundToggle } from "@/components/Controls";

const sectionIds = site.nav.map((n) => n.href.split("#")[1]).filter(Boolean);
/** Sections that light up another menu item (course projects belong to Projects). */
const alias: Record<string, string> = { work: "projects" };
const watchIds = [...sectionIds, ...Object.keys(alias)];

/**
 * Floating glass menu. A pill slides under the section you are reading,
 * a pastel line shows reading progress, and a back-to-top button with a
 * progress ring appears once you scroll.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const menu = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const lenis = useLenis();
  const pathname = usePathname();

  // scroll state, progress and which nav section is on screen
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setScrolled(scrollY > 24);
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
      if (pathname !== "/") return setActive(null);
      // the last nav section whose top has passed 40% of the screen, until the next nav section
      let current: string | null = null;
      let best = -Infinity;
      for (const id of watchIds) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= innerHeight * 0.4 && top > best) {
          best = top;
          current = alias[id] ?? id;
        }
      }
      // sections that are not in the menu (data-nav-off) clear the highlight
      if (current) {
        const cur = document.getElementById(current)!;
        document.querySelectorAll<HTMLElement>("[data-nav-off]").forEach((off) => {
          const after = cur.compareDocumentPosition(off) & Node.DOCUMENT_POSITION_FOLLOWING;
          if (after && off.getBoundingClientRect().top <= innerHeight * 0.4) current = null;
        });
      }
      setActive(current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // move the pill under the hovered link, or else the active section's link
  const [hovered, setHovered] = useState<string | null>(null);
  const target = hovered ?? (pathname === "/" ? active : null);
  useEffect(() => {
    const ul = list.current;
    const link = target ? ul?.querySelector<HTMLElement>(`[data-id="${target}"]`) : null;
    if (!ul || !link) return setPill(null);
    const a = ul.getBoundingClientRect();
    const b = link.getBoundingClientRect();
    setPill({ left: b.left - a.left, width: b.width });
  }, [target]);

  const openMenu = () => {
    menu.current?.showModal();
    lenis?.stop();
  };
  const closeMenu = () => menu.current?.close();
  const toTop = () => (lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background">
          Skip to content
        </a>
        <nav
          aria-label="Main"
          className={`glass relative mx-auto flex h-14 max-w-[84rem] items-center justify-between rounded-full pl-5 pr-2 transition-[box-shadow,background-color] duration-300 sm:pl-6 lg:h-16 ${
            scrolled ? "" : "!shadow-none"
          }`}
        >
          <Link href="/" className="font-display text-xl italic tracking-tight sm:text-2xl">
            {site.firstName}
            <span className="not-italic text-accent">.</span>
          </Link>

          <ul ref={list} onMouseLeave={() => setHovered(null)} className="relative hidden items-center text-sm font-semibold lg:flex">
            {pill && (
              <span
                aria-hidden
                className="absolute inset-y-0 rounded-full bg-surface-paper shadow-snap transition-all duration-500 ease-entrance"
                style={{ left: pill.left, width: pill.width }}
              />
            )}
            {site.nav.map((item) => {
              const id = item.href.split("#")[1];
              const isActive = pathname === "/" && active === id;
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    data-id={id}
                    onMouseEnter={() => setHovered(id)}
                    onFocus={() => setHovered(id)}
                    onBlur={() => setHovered(null)}
                    aria-current={isActive ? "true" : undefined}
                    className={`block rounded-full px-4 py-2 transition-colors duration-200 ${(hovered ?? (isActive ? id : null)) === id ? "text-accent" : "hover:text-accent"}`}
                  >
                    <T v={item.label} />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LangSwitch />
            <SoundToggle />
            <button type="button" onClick={openMenu} className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background lg:hidden" aria-haspopup="dialog">
              <T v={ui.menu} />
            </button>
          </div>

          {/* reading progress traced around the menu card */}
          <ProgressRing progress={progress} />
        </nav>

        <dialog ref={menu} onClose={() => lenis?.start()} aria-label="Menu" className="m-0 h-dvh max-h-none w-screen max-w-none wash-hero p-0 text-foreground">
          <div className="flex h-full flex-col px-5 pb-10 sm:px-8">
            <div className="flex h-20 items-center justify-between">
              <span className="font-display text-2xl italic">
                {site.firstName}
                <span className="not-italic text-accent">.</span>
              </span>
              <button type="button" onClick={closeMenu} autoFocus className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background">
                <T v={ui.close} />
              </button>
            </div>
            <ul className="mt-6 grid gap-3">
              {site.nav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={`glass flex items-center justify-between rounded-[1.5rem] px-6 py-5 font-display text-3xl italic tracking-tight hover:text-accent`}
                  >
                    <T v={item.label} />
                    <span aria-hidden className={`h-3 w-3 rounded-full ${["bg-sky-deep", "bg-mint-deep", "bg-lilac-deep", "bg-butter-deep", "bg-blush-deep"][i % 5]}`} />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-auto font-display text-lg italic text-muted">
              “<T v={site.quote} />”
            </p>
          </div>
        </dialog>
      </header>

      {/* back to top with progress ring */}
      <button
        type="button"
        onClick={toTop}
        aria-label={ui.backToTop.en}
        tabIndex={progress > 0.08 ? 0 : -1}
        aria-hidden={progress > 0.08 ? undefined : true}
        className={`glass fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full transition duration-300 ease-entrance hover:-translate-y-0.5 ${
          progress > 0.08 ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="24" cy="24" r="21" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" pathLength={1} strokeDasharray={`${progress} 1`} />
        </svg>
        <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5m-6 6 6-6 6 6" />
        </svg>
      </button>
    </>
  );
}

/** Pastel gradient stroke that runs clockwise around the rounded menu as you read. */
function ProgressRing({ progress }: { progress: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const ro = new ResizeObserver(() => setSize({ w: host.clientWidth, h: host.clientHeight }));
    ro.observe(host);
    return () => ro.disconnect();
  }, []);
  const { w, h } = size;
  return (
    <svg ref={ref} aria-hidden className="pointer-events-none absolute -inset-px overflow-visible" width={w + 2} height={h + 2}>
      <defs>
        <linearGradient id="nav-ring" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--sky-deep)" }} />
          <stop offset="0.35" style={{ stopColor: "var(--lilac-deep)" }} />
          <stop offset="0.7" style={{ stopColor: "var(--blush-deep)" }} />
          <stop offset="1" style={{ stopColor: "var(--butter-deep)" }} />
        </linearGradient>
      </defs>
      {w > 0 && (
        <rect
          x={1.5}
          y={1.5}
          width={w - 1}
          height={h - 1}
          rx={(h - 1) / 2}
          fill="none"
          stroke="url(#nav-ring)"
          strokeWidth={3}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={`${progress} 1`}
          opacity={progress > 0.002 ? 1 : 0}
        />
      )}
    </svg>
  );
}
