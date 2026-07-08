"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X, Languages as LanguagesIcon } from "lucide-react";
import { useTheme } from "./providers/ThemeProvider";
import { useLang } from "@/lib/i18n";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";

const links = [
  { id: "about", en: "About", tr: "Hakkımda" },
  { id: "experience", en: "Experience", tr: "Deneyim" },
  { id: "skills", en: "Skills", tr: "Yetenekler" },
  { id: "projects", en: "Projects", tr: "Projeler" },
  { id: "ai-builder", en: "AI Builder", tr: "AI Builder" },
  { id: "education", en: "Education", tr: "Eğitim" },
  { id: "contact", en: "Contact", tr: "İletişim" },
];

export function Nav() {
  const { theme, toggle } = useTheme();
  const { lang, toggle: toggleLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-brand via-brand-2 to-brand-3 print:hidden"
        style={{ scaleX: progress }}
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300 print:hidden",
          scrolled ? "py-2" : "py-4"
        )}
      >
        <nav
          className={cn(
            "container-wide flex items-center justify-between rounded-full px-4 py-2 transition-all duration-300",
            scrolled
              ? "border border-line bg-surface/80 shadow-sm backdrop-blur-md"
              : "border border-transparent"
          )}
        >
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-sm font-bold text-white">
              {profile.initials}
            </span>
            <span className="hidden font-display text-sm font-semibold sm:block">
              Esat Sağlam
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-brand/10 hover:text-ink"
              >
                {lang === "en" ? l.en : l.tr}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleLang}
              aria-label="Toggle language"
              className="flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-bold text-muted transition-colors hover:text-ink"
            >
              <LanguagesIcon className="h-3.5 w-3.5" />
              {lang.toUpperCase()}
            </button>
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-full border text-muted transition-colors hover:text-ink"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-9 w-9 place-items-center rounded-full border text-muted transition-colors hover:text-ink md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] md:hidden"
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="absolute right-0 top-0 h-full w-72 bg-surface p-6"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display font-semibold">
                  {t({ en: "Menu", tr: "Menü" })}
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid h-9 w-9 place-items-center rounded-full border text-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {links.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-medium text-muted transition-colors hover:bg-brand/10 hover:text-ink"
                  >
                    {lang === "en" ? l.en : l.tr}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
