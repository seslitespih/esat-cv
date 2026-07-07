"use client";

import { motion } from "framer-motion";
import { Globe2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { international } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function International() {
  const { t } = useLang();

  return (
    <section id="international" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "International", tr: "Uluslararası" })}
          title={
            <>
              {t({ en: "Lived and worked", tr: "Yaşadım ve çalıştım:" })}{" "}
              <span className="gradient-text">
                {t({ en: "across borders", tr: "sınırların ötesinde" })}
              </span>
            </>
          }
          description={t({
            en: "Real immersion — not tourism. Years abroad that shaped how I work with multicultural teams.",
            tr: "Gerçek daldırma — turizm değil. Çok kültürlü ekiplerle çalışma tarzımı şekillendiren yurt dışı yılları.",
          })}
        />

        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {international.map((p, i) => (
            <RevealItem key={i}>
              <motion.div
                whileHover={{ y: -5 }}
                className="card card-hover relative h-full overflow-hidden p-7"
              >
                <Globe2 className="absolute -right-4 -top-4 h-24 w-24 text-brand/5" />
                <div className="text-5xl">{p.flag}</div>
                <h3 className="mt-4 font-display text-xl font-semibold">{t(p.country)}</h3>
                <p className="text-xs font-medium uppercase tracking-wide text-brand">
                  {t(p.years)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t(p.what)}</p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
