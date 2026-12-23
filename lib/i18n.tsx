"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

import { usePathname } from "next/navigation";
import { parsePath, pathFor } from "./sections";
import { STRINGS, en, type Key, type Lang } from "./strings";

export type { Lang, Key };
type Str = string | ((...args: never[]) => string) | Record<string, string>;

type Dict = typeof en;
type Args<K extends Key> = Dict[K] extends (...a: infer A) => string ? A : [];

interface LangContext {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <K extends Key>(key: K, ...args: Args<K>) => string;
  dict: Dict;
}

/** Moves the address to the same page in the given language, so a copied link previews in it. */
function syncAddress(lang: Lang) {
  const { pathname, search, hash } = window.location;
  const page = parsePath(pathname);
  if (page && page.lang !== lang) window.history.replaceState(null, "", pathFor(lang, page.section) + search + hash);
}

const Ctx = createContext<LangContext | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // /es pages are always Spanish, also in the static HTML; elsewhere the stored choice applies.
  const [lang, setLangState] = useState<Lang>(parsePath(usePathname())?.lang ?? "en");

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "es") {
        setLangState("es");
        syncAddress("es");
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
    syncAddress(l);
  }, []);

  const dict = STRINGS[lang] as Dict;
  const t = useCallback(
    <K extends Key>(key: K, ...args: Args<K>): string => {
      const v = dict[key] as Str;
      return typeof v === "function" ? (v as (...a: unknown[]) => string)(...args) : (v as string);
    },
    [dict],
  );

  return <Ctx.Provider value={{ lang, setLang, t, dict }}>{children}</Ctx.Provider>;
}

export function useLang(): LangContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
