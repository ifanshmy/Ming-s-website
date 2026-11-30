"use client";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { site, ui } from "@/content/site";
import { T } from "@/lib/i18n";
import { LangSwitch, SoundToggle } from "@/components/Controls";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = () => {
    menu.current?.showModal();
    lenis?.stop();
  };
  const closeMenu = () => menu.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ease-entrance ${
        scrolled ? "border-b border-border-muted bg-background" : "border-b border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background">
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-16">
        <Link href="/" className="font-display text-2xl italic tracking-tight">
          {site.firstName}
          <span className="not-italic text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-7 text-sm font-semibold lg:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-[250ms] after:ease-plate hover:text-accent hover:after:scale-x-100">
                <T v={item.label} />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangSwitch />
          <SoundToggle />
          <button type="button" onClick={openMenu} className="rounded-full px-3 py-2 text-sm font-semibold ring-1 ring-inset ring-border-muted lg:hidden" aria-haspopup="dialog">
            <T v={ui.menu} />
          </button>
        </div>
      </nav>

      <dialog
        ref={menu}
        onClose={() => lenis?.start()}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-screen max-w-none wash-blush p-0 text-foreground"
      >
        <div className="flex h-full flex-col px-5 pb-10 sm:px-8">
          <div className="flex h-16 items-center justify-between">
            <span className="font-display text-2xl italic">
              {site.firstName}
              <span className="not-italic text-accent">.</span>
            </span>
            <button type="button" onClick={closeMenu} autoFocus className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background">
              <T v={ui.close} />
            </button>
          </div>
          <ul className="mt-10 grid gap-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={closeMenu} className="font-display text-5xl italic tracking-tight hover:text-accent">
                  <T v={item.label} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-auto font-display text-lg italic text-muted">“<T v={site.quote} />”</p>
        </div>
      </dialog>
    </header>
  );
}
