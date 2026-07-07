"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown, MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { experiences } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const { t } = useLang();
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "Experience", tr: "Deneyim" })}
          title={
            <>
              {t({ en: "Six years across", tr: "Altı yıl:" })}{" "}
              <span className="gradient-text">
                {t({ en: "factories & borders", tr: "fabrikalar & sınırlar" })}
              </span>
            </>
          }
          description={t({
            en: "Tap any role to expand responsibilities, achievements and the skills behind it.",
            tr: "Sorumlulukları, başarıları ve arkasındaki yetenekleri görmek için herhangi bir role dokunun.",
          })}
        />

        <div className="relative mt-12">
          {/* timeline spine */}
          <div className="absolute bottom-0 left-[19px] top-2 w-px bg-gradient-to-b from-brand via-brand-2/50 to-transparent sm:left-[23px]" />

          <div className="space-y-4">
            {experiences.map((exp, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={i} delay={i * 0.04}>
                  <div className="relative pl-12 sm:pl-16">
                    {/* node */}
                    <span
                      className={cn(
                        "absolute left-2 top-5 grid h-8 w-8 place-items-center rounded-full border-2 bg-surface transition-colors sm:left-3",
                        isOpen ? "border-brand text-brand" : "border-line text-muted"
                      )}
                    >
                      <Briefcase className="h-3.5 w-3.5" />
                    </span>

                    <div
                      className={cn(
                        "card overflow-hidden transition-all",
                        isOpen ? "border-brand/40" : ""
                      )}
                    >
                      <button
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-lg font-semibold">
                              {t(exp.role)}
                            </h3>
                            {exp.current && (
                              <span className="chip border-emerald-500/40 text-emerald-500">
                                {t({ en: "Current", tr: "Güncel" })}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm font-medium text-brand">{exp.company}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                            <span>{t(exp.period)}</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" /> {t(exp.location)}
                            </span>
                          </div>
                          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                            {t(exp.summary)}
                          </p>
                        </div>
                        <ChevronDown
                          className={cn(
                            "mt-1 h-5 w-5 shrink-0 text-muted transition-transform",
                            isOpen && "rotate-180 text-brand"
                          )}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-line px-5 pb-6 pt-4 sm:px-6">
                              <ul className="space-y-2.5">
                                {exp.points.map((p, j) => (
                                  <li key={j} className="flex gap-3 text-sm leading-relaxed">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand to-brand-2" />
                                    <span className="text-muted">{t(p)}</span>
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-4 flex flex-wrap gap-2">
                                {exp.tags.map((tag) => (
                                  <span key={tag} className="chip">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
