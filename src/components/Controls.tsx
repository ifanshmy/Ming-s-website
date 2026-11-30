"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Ambient } from "@/lib/ambient";
import { LANGS, T, type Lang } from "@/lib/i18n";
import { ui } from "@/content/site";

/* Language lives on <html data-lang>; components subscribe to it. */
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const readLang = () =>
  (document.documentElement.dataset.lang as Lang | undefined) ?? "en";
function applyLang(code: Lang, html: string) {
  const root = document.documentElement;
  root.dataset.lang = code;
  root.lang = html;
  try {
    localStorage.setItem("lang", code);
  } catch {}
  listeners.forEach((fn) => fn());
}

/** EN / BM / 中文: sets <html data-lang>, remembered on this device. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "en" as Lang);
  const choose = (code: Lang, html: string) => applyLang(code, html);

  return (
    <div
      role="group"
      aria-label={ui.language}
      className={`flex items-center text-xs font-semibold ${className}`}
    >
      {LANGS.map(({ code, label, name, html }, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden className="px-1 text-border-muted">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => choose(code, html)}
            aria-pressed={lang === code}
            aria-label={name}
            className={`min-h-9 min-w-8 rounded-full px-1.5 transition-colors ${lang === code ? "text-accent" : "text-muted hover:text-foreground"}`}
          >
            {label}
          </button>
        </span>
      ))}
    </div>
  );
}

/**
 * Background music, on by default. Browsers only allow sound after the visitor
 * interacts, so it starts on their first click / tap / key press (or right away
 * if the browser already allows it). Turning it off is remembered.
 */
export function SoundToggle({ className = "" }: { className?: string }) {
  const engine = useRef<Ambient | null>(null);
  const [on, setOn] = useState(true);

  // waiting = music is wanted but the browser has not allowed sound yet
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    let wanted = true;
    try {
      wanted = localStorage.getItem("music") !== "off";
    } catch {}
    // reflect the saved choice after hydration (external storage -> state)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!wanted) setOn(false);
    if (!wanted) return;
    engine.current ??= new Ambient();
    let done = false;
    const events = [
      "pointerdown",
      "pointerup",
      "click",
      "keydown",
      "touchend",
    ] as const;
    const off = () =>
      events.forEach((t) => window.removeEventListener(t, onGesture, true));
    const tryStart = () =>
      engine.current
        ?.start()
        .then(() => {
          if (done || !engine.current?.audible) return;
          done = true;
          setWaiting(false);
          off();
        })
        .catch(() => {});
    // keep listening until a gesture actually unlocks audio
    function onGesture(e: Event) {
      if ((e.target as Element | null)?.closest?.("[data-music-toggle]"))
        return;
      void tryStart();
    }
    events.forEach((t) => window.addEventListener(t, onGesture, true));
    // Some browsers already allow sound (e.g. returning visitors): try now,
    // and only show the hint if it is still silent shortly after.
    void tryStart();
    const hint = window.setTimeout(() => {
      if (!done) setWaiting(true);
    }, 700);
    return () => {
      done = true;
      window.clearTimeout(hint);
      off();
      engine.current?.stop();
    };
  }, []);

  const toggle = async () => {
    engine.current ??= new Ambient();
    const playing = engine.current.playing && engine.current.audible;
    if (on && playing) {
      engine.current.stop();
      setOn(false);
      setWaiting(false);
      try {
        localStorage.setItem("music", "off");
      } catch {}
    } else {
      await engine.current.start();
      setOn(true);
      setWaiting(false);
      try {
        localStorage.setItem("music", "on");
      } catch {}
    }
  };

  return (
    <>
      <button
        type="button"
        data-music-toggle=""
        onClick={toggle}
        aria-pressed={on}
        aria-label={ui.music}
        title={ui.music}
        className={`grid h-9 w-9 place-items-center rounded-full ring-1 ring-inset transition-colors ${on ? "bg-blush text-accent ring-blush-deep" : "text-muted ring-border-muted hover:ring-accent"} ${className}`}
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"
            fill="currentColor"
            fillOpacity="0.15"
          />
          {on ? (
            <>
              <path
                d="M15.5 9.2a4 4 0 0 1 0 5.6"
                className="motion-safe:animate-pulse"
              />
              <path
                d="M18.3 6.6a7.6 7.6 0 0 1 0 10.8"
                className="motion-safe:animate-pulse"
                style={{ animationDelay: "0.3s" }}
              />
            </>
          ) : (
            <path d="m16 9.5 5 5m0-5-5 5" />
          )}
        </svg>
      </button>
      {waiting &&
        on &&
        createPortal(
          <button
            type="button"
            data-music-toggle=""
            onClick={toggle}
            className="glass fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 motion-safe:animate-[hint_2.4s_ease-in-out_infinite]"
          >
            <span aria-hidden className="text-accent">
              ♪
            </span>
            <T v={ui.tapForMusic} />
          </button>,
          document.body,
        )}
    </>
  );
}
