"use client";

import { VariantProvider, type Variant } from "@/lib/variant";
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
      </div>
    </VariantProvider>
  );
}
