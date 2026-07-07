"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { languages } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function Languages() {
  const { t } = useLang();

  return (
    <section id="languages" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "Languages", tr: "Diller" })}
          title={
            <>
              {t({ en: "Fluent across", tr: "Akıcı:" })}{" "}
              <span className="gradient-text">
                {t({ en: "five languages", tr: "beş dil" })}
              </span>
            </>
          }
          description={t({
            en: "From native Turkish to advanced Mandarin, English and Kyrgyz — language is my core professional edge.",
            tr: "Anadili Türkçe'den ileri seviye Mandarin, İngilizce ve Kırgızca'ya — dil, mesleki gücümün merkezinde.",
          })}
        />

        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2">
          {languages.map((l, i) => (
            <RevealItem key={i}>
              <div className="card card-hover p-6">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{l.flag}</span>
                    <div>
                      <h3 className="font-display font-semibold">{t(l.name)}</h3>
                      <p className="text-xs text-muted">{t(l.level)}</p>
                    </div>
                  </div>
                  <span className="font-display text-sm font-bold gradient-text">
                    {l.value}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-line/60">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-brand via-brand-2 to-brand-3"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.value}%` }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 1.1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                {l.note && (
                  <p className="mt-2 text-xs font-medium text-brand">{t(l.note)}</p>
                )}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
