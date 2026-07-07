"use client";

import { motion } from "framer-motion";
import { Check, Cog, Languages as LangIcon, Cpu, Heart } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { skillGroups } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

const icons = [Cog, LangIcon, Cpu, Heart];

export function Skills() {
  const { t } = useLang();

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "Skills", tr: "Yetenekler" })}
          title={
            <>
              {t({ en: "A rare mix of", tr: "Ender bir bileşim:" })}{" "}
              <span className="gradient-text">
                {t({ en: "hard & human skills", tr: "teknik & insani yetkinlik" })}
              </span>
            </>
          }
        />

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <RevealItem key={i}>
                <motion.div whileHover={{ y: -4 }} className="card card-hover h-full p-7">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand/15 to-brand-2/15 text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{t(group.title)}</h3>
                  </div>
                  <ul className="space-y-3">
                    {group.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-muted">{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
