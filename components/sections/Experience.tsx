"use client";

import { Briefcase, MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { experiences } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const { t } = useLang();

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "Experience", tr: "Deneyim" })}
          title={t({ en: "Work experience", tr: "İş deneyimi" })}
        />

        <div className="relative mt-12">
          {/* timeline spine */}
          <div className="absolute bottom-0 left-[19px] top-2 w-px bg-line sm:left-[23px]" />

          <div className="space-y-5">
            {experiences.map((exp, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div className="relative pl-12 sm:pl-16">
                  {/* node */}
                  <span className="absolute left-2 top-5 grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-muted sm:left-3">
                    <Briefcase className="h-3.5 w-3.5" />
                  </span>

                  <div className="card p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold">{t(exp.role)}</h3>
                      {exp.current && (
                        <span className="chip border-emerald-500/40 text-emerald-500">
                          {t({ en: "Current", tr: "Güncel" })}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium accent-text">{exp.company}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                      <span>{t(exp.period)}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {t(exp.location)}
                      </span>
                    </div>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                      {t(exp.summary)}
                    </p>

                    <ul className="mt-4 space-y-2.5 border-t border-line pt-4">
                      {exp.points.map((p, j) => (
                        <li key={j} className="flex gap-3 text-sm leading-relaxed">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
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
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
