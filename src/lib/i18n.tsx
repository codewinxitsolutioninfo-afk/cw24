"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { L } from "./site";

export type Lang = "en" | "mr";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggle: () => void; t: (v: L) => string };

const LangContext = createContext<Ctx | null>(null);
const KEY = "kendre-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore the saved language after hydration
    if (saved === "mr" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "mr" ? "mr" : "en";
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(KEY, l);
  }, []);

  const toggle = useCallback(() => setLang(lang === "en" ? "mr" : "en"), [lang, setLang]);
  const t = useCallback((v: L) => v[lang], [lang]);

  return <LangContext.Provider value={{ lang, setLang, toggle, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

/** Inline bilingual text: <T v={{ en: "...", mr: "..." }} /> */
export function T({ v }: { v: L }) {
  const { t } = useLang();
  return <>{t(v)}</>;
}
