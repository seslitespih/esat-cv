"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { profile } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 1600);
  };

  const items = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, copyable: true },
    { icon: Phone, label: t({ en: "Phone", tr: "Telefon" }), value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, copyable: true },
    { icon: MapPin, label: t({ en: "Location", tr: "Konum" }), value: t(profile.location), href: undefined, copyable: false },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="card relative overflow-hidden p-8 text-center sm:p-14">
            <div className="pointer-events-none absolute inset-0 hairline-grid opacity-40" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />

            <div className="relative">
              <span className="section-eyebrow justify-center">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {t({ en: "Contact", tr: "İletişim" })}
              </span>
              <h2 className="section-title text-balance">
                {t({ en: "Let's build something", tr: "Birlikte bir şey" })}{" "}
                <span className="gradient-text">
                  {t({ en: "worth shipping", tr: "üretelim" })}
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">
                {t({
                  en: "Open to international and remote roles in quality, operations, interpretation or AI-assisted product work. I usually reply within a day.",
                  tr: "Kalite, operasyon, tercümanlık veya AI destekli ürün alanında uluslararası ve uzaktan rollere açığım. Genellikle bir gün içinde dönüş yapıyorum.",
                })}
              </p>

              <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
                {items.map((item) => {
                  const Icon = item.icon;
                  const inner = (
                    <>
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand/15 to-brand-2/15 text-brand">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 text-left">
                        <div className="text-[11px] uppercase tracking-wide text-muted">
                          {item.label}
                        </div>
                        <div className="truncate text-sm font-medium">{item.value}</div>
                      </div>
                      {item.copyable && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            copy(item.value);
                          }}
                          aria-label="Copy"
                          className="ml-auto text-muted transition-colors hover:text-brand"
                        >
                          {copied === item.value ? (
                            <Check className="h-4 w-4 text-emerald-500" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      )}
                    </>
                  );
                  return item.href ? (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      whileHover={{ y: -3 }}
                      className="flex items-center gap-3 rounded-2xl border border-line bg-bg/40 p-4"
                    >
                      {inner}
                    </motion.a>
                  ) : (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-2xl border border-line bg-bg/40 p-4"
                    >
                      {inner}
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  {t({ en: "Email me", tr: "Bana e-posta gönder" })}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
