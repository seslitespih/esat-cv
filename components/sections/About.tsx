"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { about, summary } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "About me", tr: "Hakkımda" })}
          title={
            <>
              {t({ en: "A linguist who ships", tr: "Ürün çıkaran bir dil insanı" })}{" "}
              <span className="gradient-text">
                {t({ en: "products.", tr: "ürünler." })}
              </span>
            </>
          }
          description={t({
            en: "China-language graduate, honor student, quality-control manager, interpreter and AI builder — one story told across cultures and disciplines.",
            tr: "Çin Dili mezunu, onur öğrencisi, kalite kontrol yöneticisi, tercüman ve AI geliştirici — kültürler ve disiplinler arasında anlatılan tek bir hikâye.",
          })}
        />

        {/* summary quote */}
        <Reveal className="mt-10">
          <div className="card relative overflow-hidden p-8 sm:p-10">
            <Quote className="absolute -right-2 -top-2 h-24 w-24 text-brand/10" />
            <p className="max-w-4xl text-balance text-lg font-medium leading-relaxed sm:text-xl">
              {t(summary)}
            </p>
          </div>
        </Reveal>

        {/* story cards */}
        <RevealGroup className="mt-6 grid gap-5 md:grid-cols-2">
          {about.map((item, i) => (
            <RevealItem key={i}>
              <motion.div
                whileHover={{ y: -4 }}
                className="card card-hover h-full p-7"
              >
                <div className="mb-3 inline-grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand/15 to-brand-2/15 font-display text-lg font-bold gradient-text">
                  {i + 1}
                </div>
                <h3 className="font-display text-xl font-semibold">{t(item.title)}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t(item.body)}</p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
