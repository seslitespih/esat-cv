"use client";

import { motion } from "framer-motion";
import { BadgeCheck, HeartHandshake, Sparkle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { certifications, volunteer, interests } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function CertsVolunteer() {
  const { t } = useLang();

  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "Credentials & Community", tr: "Belgeler & Topluluk" })}
          title={
            <>
              {t({ en: "Certified,", tr: "Belgeli," })}{" "}
              <span className="gradient-text">
                {t({ en: "and giving back", tr: "ve topluma katkı" })}
              </span>
            </>
          }
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* certifications */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
              <BadgeCheck className="h-5 w-5 text-brand" />
              {t({ en: "Certifications", tr: "Sertifikalar" })}
            </h3>
            <RevealGroup className="space-y-3">
              {certifications.map((c, i) => (
                <RevealItem key={i}>
                  <motion.div whileHover={{ x: 4 }} className="card card-hover p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-semibold">{t(c.title)}</h4>
                        <p className="mt-0.5 text-sm text-muted">{t(c.detail)}</p>
                        <p className="mt-1 text-xs font-medium text-brand">{t(c.issuer)}</p>
                      </div>
                      <BadgeCheck className="h-5 w-5 shrink-0 text-brand/60" />
                    </div>
                  </motion.div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* volunteer + interests */}
          <div>
            <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
              <HeartHandshake className="h-5 w-5 text-brand" />
              {t({ en: "Volunteer Work", tr: "Gönüllü Deneyimler" })}
            </h3>
            <RevealGroup className="space-y-3">
              {volunteer.map((v, i) => (
                <RevealItem key={i}>
                  <div className="card p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h4 className="font-semibold">{v.org}</h4>
                        <p className="text-sm text-muted">{t(v.role)}</p>
                      </div>
                      <span className="chip">{v.period}</span>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal className="mt-6">
              <div className="card p-5">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted">
                  <Sparkle className="h-4 w-4 text-brand" />
                  {t({ en: "Interests", tr: "İlgi Alanları" })}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {interests.map((it, i) => (
                    <span key={i} className="chip">
                      {t(it)}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
