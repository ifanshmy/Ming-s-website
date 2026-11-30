"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Ambient } from "@/lib/ambient";
import { LANGS, type Lang } from "@/lib/i18n";
import { ui } from "@/content/site";

/* Language lives on <html data-lang>; components subscribe to it. */
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const readLang = () => (document.documentElement.dataset.lang as Lang | undefined) ?? "en";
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
    <div role="group" aria-label={ui.language} className={`flex items-center text-xs font-semibold ${className}`}>
      {LANGS.map(({ code, label, name, html }, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden className="px-1 text-border-muted">/</span>}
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

/** Background music on/off. Always starts off; music begins only when the visitor presses it. */
export function SoundToggle({ className = "" }: { className?: string }) {
  const engine = useRef<Ambient | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => () => engine.current?.stop(), []);

  const toggle = async () => {
    engine.current ??= new Ambient();
    if (on) {
      engine.current.stop();
      setOn(false);
    } else {
      await engine.current.start();
      setOn(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={ui.music}
      title={ui.music}
      className={`group grid h-9 w-9 place-items-center rounded-full ring-1 ring-inset transition-colors ${on ? "bg-blush ring-blush-deep" : "ring-border-muted hover:ring-accent"} ${className}`}
    >
      <span aria-hidden className="flex h-3.5 items-end gap-[3px]">
        {[0.45, 1, 0.7].map((h, i) => (
          <span
            key={i}
            className={`w-[3px] origin-bottom rounded-full ${on ? "bg-accent motion-safe:animate-[eq_1.1s_ease-in-out_infinite]" : "bg-muted"}`}
            style={{ height: `${h * 100}%`, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>
    </button>
  );
}
