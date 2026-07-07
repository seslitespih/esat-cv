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
          title={t({ en: "Who I am", tr: "Ben kimim" })}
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
                <div className="mb-4 inline-grid h-9 w-9 place-items-center rounded-lg border border-line font-display text-sm font-semibold accent-text">
                  {i + 1}
                </div>
                <p className="leading-relaxed text-muted">{t(item.body)}</p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
