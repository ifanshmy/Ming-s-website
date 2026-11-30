/**
 * Tiny static-site i18n: every translated string is an L = { en, ms, zh }.
 * <T> renders all three, each wrapped in a `data-l` span; CSS shows only the
 * one matching <html data-lang>. So it works in server and client components,
 * needs no routing, and switching language is instant.
 */
export const LANGS = [
  { code: "en", label: "EN", name: "English", html: "en" },
  { code: "ms", label: "BM", name: "Bahasa Melayu", html: "ms" },
  { code: "zh", label: "中文", name: "中文", html: "zh-Hans" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
export type L = Record<Lang, string>;

/** Build a translated string. */
export const l = (en: string, ms: string, zh: string): L => ({ en, ms, zh });

/** Same text in every language (names, brands). */
export const same = (s: string): L => ({ en: s, ms: s, zh: s });

type Props = {
  v: L;
  /** Optional wrapper, e.g. to feed each language into <SplitText>. */
  render?: (text: string, lang: Lang) => React.ReactNode;
};

export function T({ v, render }: Props) {
  return (
    <>
      {LANGS.map(({ code, html }) => (
        <span key={code} data-l={code} lang={html}>
          {render ? render(v[code], code) : v[code]}
        </span>
      ))}
    </>
  );
}

/** Runs before paint so a saved language never flashes English first. */
export const langBootScript = `try{var l=localStorage.getItem("lang");if(l==="ms"||l==="zh"){var d=document.documentElement;d.dataset.lang=l;d.lang=l==="zh"?"zh-Hans":"ms";}}catch(e){}`;
