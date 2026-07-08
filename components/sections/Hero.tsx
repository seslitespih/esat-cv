"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, FileDown } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { profile, heroStats, languages } from "@/lib/content";
import { CountUp } from "@/components/ui/CountUp";

export function Hero() {
  const { t } = useLang();
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setRoleIdx((i) => (i + 1) % profile.roles.length),
      2800
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative pt-32 pb-16 sm:pt-40">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-7 inline-flex items-center gap-2.5 text-sm text-muted"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t(profile.available)}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.02em] sm:text-6xl md:text-7xl"
            >
              Muhammet
              <br />
              Esat Sağlam
            </motion.h1>

            {/* rotating role */}
            <div className="mt-5 flex h-8 items-center overflow-hidden text-lg font-medium text-muted sm:text-xl">
              <span className="mr-3 h-px w-8 bg-brand/60" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIdx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="accent-text"
                >
                  {t(profile.roles[roleIdx])}
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
            >
              {t(profile.headline)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 accent-text" />
                {t(profile.location)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-4 w-4 accent-text" />
                {profile.email}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <a href="#projects" className="btn-primary">
                {t({ en: "View my work", tr: "Projelerimi gör" })}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn-ghost">
                {t({ en: "Get in touch", tr: "İletişime geç" })}
              </a>
              <a
                href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/Muhammet-Esat-Saglam-CV.pdf`}
                download
                className="btn-ghost"
              >
                <FileDown className="h-4 w-4" />
                {t({ en: "Download CV", tr: "CV indir" })}
              </a>
            </motion.div>
          </div>

          {/* right: portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[13rem]"
          >
            <Portrait />
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="chip">🇨🇳 HSK 4 · HSKK</span>
              <span className="chip">
                🎓 {t({ en: "Honor · 3.31", tr: "Onur · 3.31" })}
              </span>
            </div>
          </motion.div>
        </div>

        {/* language line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {t({ en: "Speaks", tr: "Konuşur" })}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {languages.map((l) => (
              <span key={l.name.en} className="inline-flex items-center gap-2 text-sm">
                <span>{l.flag}</span>
                <span className="font-medium">{t(l.name)}</span>
                <span className="text-muted">· {t(l.level).split(" · ")[0]}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 grid grid-cols-2 gap-y-6 border-t border-line pt-8 sm:grid-cols-4"
        >
          {heroStats.map((s) => (
            <div key={s.label.en} className="sm:border-l sm:border-line sm:pl-5 sm:first:border-l-0 sm:first:pl-0">
              {s.top && (
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide accent-text">
                  {t(s.top)}
                </div>
              )}
              <div className="font-display text-3xl font-semibold sm:text-4xl">
                <CountUp value={s.value} />
              </div>
              <div className="mt-1 text-xs text-muted sm:text-sm">{t(s.label)}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Portrait() {
  const [error, setError] = useState(false);
  return (
    <div className="relative">
      <div className="absolute -inset-3 -z-10 rounded-[1.4rem] border border-line opacity-60" />
      <div className="aspect-[4/5] overflow-hidden rounded-[1.2rem] border border-line bg-surface shadow-[var(--shadow)]">
        {!error ? (
          // Drop a portrait at /public/portrait.jpg to replace the monogram.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/portrait.png`}
            alt="Muhammet Esat Sağlam"
            className="h-full w-full object-cover"
            onError={() => setError(true)}
          />
        ) : (
          <div
            className="grid h-full w-full place-items-center"
            style={{ background: "rgb(var(--brand) / 0.06)" }}
          >
            <span className="font-display text-7xl font-semibold accent-text">
              {profile.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
