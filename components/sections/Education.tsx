"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { education } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  const { t } = useLang();

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "Education", tr: "Eğitim" })}
          title={
            <>
              {t({ en: "Studied", tr: "Okuduğum:" })}{" "}
              <span className="gradient-text">
                {t({ en: "languages & trade", tr: "diller & ticaret" })}
              </span>
            </>
          }
        />

        <div className="relative mt-12">
          <div className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-brand via-brand-2/40 to-transparent sm:left-[23px]" />
          <div className="space-y-4">
            {education.map((e, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="relative pl-12 sm:pl-16">
                  <span className="absolute left-2 top-5 grid h-8 w-8 place-items-center rounded-full border-2 border-line bg-surface text-muted sm:left-3">
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>
                  <motion.div whileHover={{ y: -3 }} className="card card-hover p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg font-semibold">{t(e.degree)}</h3>
                          {e.honor && (
                            <span className="chip border-amber-500/40 text-amber-500">
                              <Award className="h-3 w-3" />
                              {t({ en: "Honor Student", tr: "Onur Öğrencisi" })}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-medium text-brand">{t(e.school)}</p>
                        <p className="mt-1 text-xs text-muted">{t(e.period)}</p>
                        {e.detail && (
                          <p className="mt-2 text-sm text-muted">{t(e.detail)}</p>
                        )}
                      </div>
                      {e.gpa && (
                        <div className="text-right">
                          <div className="font-display text-2xl font-bold gradient-text">
                            {e.gpa}
                          </div>
                          <div className="text-[10px] uppercase tracking-wide text-muted">
                            GPA
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
