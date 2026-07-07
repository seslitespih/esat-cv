"use client";

import { ArrowUp } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { profile } from "@/lib/content";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-xs font-bold text-white">
            {profile.initials}
          </span>
          <div className="text-sm">
            <span className="font-semibold">{profile.name}</span>
            <span className="ml-2 text-muted">© {year}</span>
          </div>
        </div>

        <p className="text-center text-xs text-muted">
          {t({
            en: "Built with Next.js, Tailwind & Framer Motion — designed as a living résumé.",
            tr: "Next.js, Tailwind & Framer Motion ile — yaşayan bir özgeçmiş olarak tasarlandı.",
          })}
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-brand/40 hover:text-ink"
        >
          {t({ en: "Back to top", tr: "Başa dön" })}
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
