"use client";

import Link from "next/link";
import { ArrowLeftRight } from "lucide-react";
import { VariantProvider, type Variant } from "@/lib/variant";
import { useLang } from "@/lib/i18n";
import { Background } from "@/components/Background";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Languages } from "@/components/sections/Languages";
import { Projects } from "@/components/sections/Projects";
import { AIBuilder } from "@/components/sections/AIBuilder";
import { Education } from "@/components/sections/Education";
import { International } from "@/components/sections/International";
import { CertsVolunteer } from "@/components/sections/CertsVolunteer";
import { Contact } from "@/components/sections/Contact";

export function Site({ variant }: { variant: Variant }) {
  const scope = variant === "warm" ? "v-warm" : "v-editorial";

  return (
    <VariantProvider variant={variant}>
      <div className={`${scope} min-h-screen bg-bg font-sans text-ink`}>
        <Background />
        <Nav />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Languages />
          <Projects />
          <AIBuilder />
          <Education />
          <International />
          <CertsVolunteer />
          <Contact />
        </main>
        <Footer />
        <VariantSwitch variant={variant} />
      </div>
    </VariantProvider>
  );
}

/** Small floating pill to compare the two design directions. */
function VariantSwitch({ variant }: { variant: Variant }) {
  const { t } = useLang();
  const other = variant === "warm" ? "editorial" : "warm";
  const otherLabel =
    other === "warm"
      ? t({ en: "Warm Premium", tr: "Warm Premium" })
      : t({ en: "Editorial Light", tr: "Editorial Light" });

  return (
    <Link
      href={`/${other}`}
      className="fixed bottom-5 left-1/2 z-[65] flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-surface/90 px-4 py-2.5 text-xs font-semibold shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:-translate-x-1/2"
    >
      <ArrowLeftRight className="h-3.5 w-3.5 accent-text" />
      {t({ en: "Switch style →", tr: "Stili değiştir →" })}
      <span className="accent-text">{otherLabel}</span>
    </Link>
  );
}
