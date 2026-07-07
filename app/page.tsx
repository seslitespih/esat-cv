"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export default function Chooser() {
  const { lang, toggle, t } = useLang();

  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-16">
      {/* quiet backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgb(99 102 241 / 0.10), transparent 70%)",
        }}
      />

      <button
        onClick={toggle}
        className="absolute right-5 top-5 rounded-full border border-line px-3 py-1.5 text-xs font-bold text-muted transition-colors hover:text-ink"
      >
        {lang.toUpperCase()}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
          {profile.name}
        </p>
        <h1 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {t({
            en: "Two ways to read my story.",
            tr: "Hikâyemi okumanın iki yolu.",
          })}
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-pretty text-muted">
          {t({
            en: "Same résumé, two design directions. Pick the one you like — you can switch anytime.",
            tr: "Aynı özgeçmiş, iki tasarım yönü. Beğendiğini seç — istediğin an değiştirebilirsin.",
          })}
        </p>
      </motion.div>

      <div className="grid w-full max-w-4xl gap-6 sm:grid-cols-2">
        <ChooserCard
          href="/editorial"
          delay={0.1}
          name={t({ en: "Editorial Light", tr: "Editorial Light" })}
          note={t({ en: "Clean · precise · corporate", tr: "Temiz · net · kurumsal" })}
          swatches={["#f7f7f9", "#ffffff", "#4338ca"]}
          textColor="#11141d"
          previewFont="'Sora', sans-serif"
        />
        <ChooserCard
          href="/warm"
          delay={0.2}
          name={t({ en: "Warm Premium", tr: "Warm Premium" })}
          note={t({ en: "Editorial · warm · magazine", tr: "Editöryel · sıcak · dergi" })}
          swatches={["#f5f1e9", "#fcfaf5", "#165242"]}
          textColor="#211d18"
          previewFont="'Fraunces', Georgia, serif"
        />
      </div>

      <p className="mt-10 text-center text-xs text-muted">
        {t({
          en: "Tip: each version has a light/dark toggle and full EN/TR support.",
          tr: "İpucu: her sürümde açık/koyu tema ve tam EN/TR desteği var.",
        })}
      </p>
    </main>
  );
}

function ChooserCard({
  href,
  name,
  note,
  swatches,
  textColor,
  previewFont,
  delay,
}: {
  href: string;
  name: string;
  note: string;
  swatches: [string, string, string];
  textColor: string;
  previewFont: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      <Link href={href} className="group block">
        <div className="overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-2xl group-hover:shadow-black/10">
          {/* mini preview */}
          <div
            className="relative h-52 p-6"
            style={{ background: swatches[0] }}
          >
            <div
              className="absolute right-4 top-4 h-8 w-8 rounded-full"
              style={{ background: swatches[2] }}
            />
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: swatches[2] }}
            >
              Résumé
            </div>
            <div
              className="mt-3 text-2xl leading-tight"
              style={{ color: textColor, fontFamily: previewFont, fontWeight: 600 }}
            >
              Muhammet
              <br />
              Esat Sağlam
            </div>
            <div className="absolute bottom-6 left-6 flex gap-1.5">
              {swatches.map((s, i) => (
                <span
                  key={i}
                  className="h-3 w-3 rounded-full ring-1 ring-black/5"
                  style={{ background: s }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-6">
            <div>
              <h2 className="font-display text-lg font-semibold">{name}</h2>
              <p className="mt-0.5 text-sm text-muted">{note}</p>
            </div>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-transparent group-hover:bg-ink group-hover:text-bg">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
