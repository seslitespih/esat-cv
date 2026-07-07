"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "tr";

/** A bilingual string. */
export type Loc = { en: string; tr: string };

/** Pick the right language out of a Loc, gracefully falling back. */
export function pick(value: Loc, lang: Lang): string {
  return value[lang] ?? value.en;
}

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (value: Loc) => string;
};

const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" &&
      (localStorage.getItem("lang") as Lang | null)) || null;
    if (saved === "en" || saved === "tr") {
      setLangState(saved);
    } else if (typeof navigator !== "undefined" && navigator.language.startsWith("tr")) {
      setLangState("tr");
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
    if (typeof document !== "undefined") document.documentElement.lang = l;
  };

  const toggle = () => setLang(lang === "en" ? "tr" : "en");

  const t = (value: Loc) => pick(value, lang);

  return (
    <LangContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
