"use client";

import { motion } from "framer-motion";
import { Bot, Zap, Repeat, Wrench } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { aiStack } from "@/lib/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const pillars = [
  {
    icon: Zap,
    title: { en: "Rapid prototyping", tr: "Hızlı prototipleme" },
    body: {
      en: "From idea to working product in days, not months — validating with real users fast.",
      tr: "Fikirden çalışan ürüne aylarca değil günler içinde — gerçek kullanıcılarla hızlı doğrulama.",
    },
  },
  {
    icon: Repeat,
    title: { en: "Workflow automation", tr: "İş akışı otomasyonu" },
    body: {
      en: "Turning repetitive factory and office tasks into reliable, automated flows.",
      tr: "Tekrarlayan fabrika ve ofis işlerini güvenilir, otomatik akışlara dönüştürme.",
    },
  },
  {
    icon: Wrench,
    title: { en: "Improving production systems", tr: "Üretim sistemlerini iyileştirme" },
    body: {
      en: "Shipping tools that live in production and get better with each iteration.",
      tr: "Yayında yaşayan ve her yinelemede gelişen araçlar çıkarma.",
    },
  },
  {
    icon: Bot,
    title: { en: "Solving real problems", tr: "Gerçek problemleri çözme" },
    body: {
      en: "Every project starts from a concrete business pain — not a tech demo.",
      tr: "Her proje somut bir iş sorunundan başlar — bir teknoloji gösterisinden değil.",
    },
  },
];

export function AIBuilder() {
  const { t } = useLang();

  return (
    <section id="ai-builder" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="card relative overflow-hidden p-8 sm:p-12">
          {/* glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-2/20 blur-3xl" />

          <div className="relative">
            <SectionHeader
              eyebrow={t({ en: "AI Builder", tr: "AI Builder" })}
              title={t({ en: "I build software with AI", tr: "AI ile yazılım geliştiriyorum" })}
              description={t({
                en: "I practice AI-assisted development: rapidly prototyping apps, automating workflows and improving production systems to solve real-world business problems.",
                tr: "AI destekli geliştirme yapıyorum: uygulamaları hızla prototipliyor, iş akışlarını otomatikleştiriyor ve üretim sistemlerini iyileştirerek gerçek iş problemlerini çözüyorum.",
              })}
            />

            {/* value proposition */}
            <Reveal className="mt-8">
              <div className="rounded-2xl border border-brand/30 bg-brand/5 p-6 sm:p-7">
                <p className="text-balance text-base font-medium leading-relaxed sm:text-lg">
                  {t({
                    en: "If a factory or company brings me their problems, pain points, time-consuming tasks or error-prone processes, I design and build systems that solve them.",
                    tr: "Bir fabrika ya da firma; sorunlarını, dertlerini, çok zaman alan işlerini veya yanlış yapılan süreçlerini bana iletirse, bunları çözebilecek sistemleri tasarlar ve kurarım.",
                  })}
                </p>
              </div>
            </Reveal>

            <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <RevealItem key={i}>
                    <div className="h-full rounded-2xl border border-line bg-bg/40 p-5">
                      <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand/20 to-brand-2/20 text-brand">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display font-semibold">{t(p.title)}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{t(p.body)}</p>
                    </div>
                  </RevealItem>
                );
              })}
            </RevealGroup>

            {/* tech grid */}
            <Reveal className="mt-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {t({ en: "Tools & technologies", tr: "Araçlar & teknolojiler" })}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {aiStack.map((tech, i) => (
                  <motion.span
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }}
                    whileHover={{ y: -3 }}
                    className="group inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:border-brand/50"
                  >
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-brand to-brand-2" />
                    {tech.name}
                    <span className="text-[10px] uppercase tracking-wide text-muted opacity-0 transition-opacity group-hover:opacity-100">
                      {tech.group}
                    </span>
                  </motion.span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
