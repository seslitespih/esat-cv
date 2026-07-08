"use client";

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
          title={t({ en: "Languages", tr: "Diller" })}
        />

        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {languages.map((l, i) => (
            <RevealItem key={i}>
              <div className="card card-hover flex items-center gap-4 p-5">
                <span className="text-3xl">{l.flag}</span>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold">{t(l.name)}</h3>
                  <p className="text-sm text-muted">{t(l.level)}</p>
                  {l.note && (
                    <p className="mt-0.5 text-xs font-medium accent-text">{t(l.note)}</p>
                  )}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
