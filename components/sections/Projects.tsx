"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  X,
  Layers,
  Target,
  Wrench,
  Rocket,
  ListChecks,
  Cpu,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { projects, type Project } from "@/lib/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", en: "All", tr: "Tümü" },
  { id: "Factory Automation", en: "Factory", tr: "Fabrika" },
  { id: "AI Product", en: "AI", tr: "AI" },
  { id: "Mobile App", en: "Mobile", tr: "Mobil" },
  { id: "Product", en: "Product", tr: "Ürün" },
];

export function Projects() {
  const { t, lang } = useLang();
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = projects.filter(
    (p) => active === "all" || p.category.en.startsWith(active)
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow={t({ en: "Projects", tr: "Projeler" })}
          title={t({ en: "Things I've built", tr: "Yaptığım işler" })}
          description={t({
            en: "Factory systems, mobile apps and AI products I've designed and shipped — on the web, iOS and Android.",
            tr: "Web, iOS ve Android üzerinde tasarlayıp yayınladığım fabrika sistemleri, mobil uygulamalar ve AI ürünleri.",
          })}
        />

        {/* filters */}
        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
                active === f.id
                  ? "border-transparent bg-gradient-to-r from-brand to-brand-2 text-white shadow-lg shadow-brand/30"
                  : "text-muted hover:border-brand/40 hover:text-ink"
              )}
            >
              {lang === "en" ? f.en : f.tr}
            </button>
          ))}
        </div>

        {/* grid */}
        <RevealGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <RevealItem key={p.id}>
                <motion.article
                  layout
                  onClick={() => setSelected(p)}
                  whileHover={{ y: -6 }}
                  className="card card-hover group h-full cursor-pointer overflow-hidden"
                >
                  {/* banner */}
                  <div
                    className="relative h-28 overflow-hidden border-b border-line"
                    style={{ background: "rgb(var(--brand) / 0.05)" }}
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-full hairline-grid opacity-40"
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(90deg, #000, transparent 70%)",
                        maskImage: "linear-gradient(90deg, #000, transparent 70%)",
                      }}
                    />
                    <span
                      className="absolute bottom-1 left-4 font-display text-6xl font-semibold leading-none"
                      style={{ color: "rgb(var(--brand) / 0.22)" }}
                    >
                      {p.name[0]}
                    </span>
                    <div className="absolute right-3 top-3 flex gap-1.5">
                      {p.platforms.map((pl) => (
                        <span key={pl} className="chip !bg-surface !px-2 !py-0.5 !text-[10px]">
                          {pl}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-brand">
                        {t(p.category)}
                      </span>
                      <span className="text-[11px] text-muted">{p.year}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {t(p.tagline)}
                    </p>

                    {/* key features — visible without opening the case study */}
                    <ul className="mt-4 space-y-1.5">
                      {p.features.slice(0, 3).map((f, k) => (
                        <li key={k} className="flex gap-2 text-[13px] leading-snug text-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                          {t(f)}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 4).map((tech) => (
                        <span key={tech} className="chip !px-2 !py-0.5 !text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                      <span className="flex items-center gap-1 text-sm font-semibold accent-text">
                        {t({ en: "Details", tr: "Detaylar" })}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      {p.url && (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(p.url, "_blank", "noopener,noreferrer");
                          }}
                          className="text-xs font-medium text-muted underline decoration-line underline-offset-2 hover:accent-text"
                        >
                          {t({ en: "Live ↗", tr: "Canlı ↗" })}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              </RevealItem>
            ))}
          </AnimatePresence>
        </RevealGroup>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { t } = useLang();

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto p-4 sm:p-6"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 my-4 w-full max-w-3xl overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
          >
            {/* header banner */}
            <div
              className="relative h-36 border-b border-line sm:h-40"
              style={{ background: "rgb(var(--brand) / 0.06)" }}
            >
              <div
                className="absolute inset-0 hairline-grid opacity-40"
                style={{
                  WebkitMaskImage: "linear-gradient(90deg, #000, transparent 75%)",
                  maskImage: "linear-gradient(90deg, #000, transparent 75%)",
                }}
              />
              <span
                className="absolute -bottom-2 right-4 font-display text-[7rem] font-semibold leading-none"
                style={{ color: "rgb(var(--brand) / 0.14)" }}
              >
                {project.name[0]}
              </span>
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-5 left-6">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] accent-text">
                  {t(project.category)} · {project.year}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold">{project.name}</h3>
              </div>
            </div>

            <div className="max-h-[calc(100vh-16rem)] overflow-y-auto p-6 sm:p-8">
              <p className="text-balance text-lg font-medium leading-relaxed">
                {t(project.tagline)}
              </p>

              {/* metrics */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {project.metrics.map((m, i) => (
                  <div key={i} className="rounded-2xl border border-line bg-bg/40 p-4 text-center">
                    <div className="font-display text-xl font-bold gradient-text">
                      {m.value}
                    </div>
                    <div className="mt-1 text-[11px] leading-tight text-muted">
                      {t(m.label)}
                    </div>
                  </div>
                ))}
              </div>

              <Block icon={Target} title={t({ en: "Problem", tr: "Problem" })}>
                {t(project.problem)}
              </Block>
              <Block icon={Rocket} title={t({ en: "Solution", tr: "Çözüm" })}>
                {t(project.solution)}
              </Block>
              <Block icon={Layers} title={t({ en: "Architecture", tr: "Mimari" })}>
                {t(project.architecture)}
              </Block>

              {/* features */}
              <div className="mt-6">
                <SubTitle icon={ListChecks}>
                  {t({ en: "Key Features", tr: "Öne Çıkan Özellikler" })}
                </SubTitle>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 rounded-xl border border-line bg-bg/30 px-3 py-2 text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand to-brand-2" />
                      <span className="text-muted">{t(f)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* challenges + roadmap */}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <SubTitle icon={Wrench}>
                    {t({ en: "Challenges", tr: "Zorluklar" })}
                  </SubTitle>
                  <ul className="mt-3 space-y-2">
                    {project.challenges.map((c, i) => (
                      <li key={i} className="flex gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                        {t(c)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <SubTitle icon={Rocket}>
                    {t({ en: "Roadmap", tr: "Yol Haritası" })}
                  </SubTitle>
                  <ul className="mt-3 space-y-2">
                    {project.roadmap.map((r, i) => (
                      <li key={i} className="flex gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        {t(r)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* tech */}
              <div className="mt-6">
                <SubTitle icon={Cpu}>
                  {t({ en: "Tech Stack", tr: "Teknoloji" })}
                </SubTitle>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* links */}
              <div className="mt-8 flex flex-wrap gap-3">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    {t({ en: "Live demo", tr: "Canlı demo" })}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={project.github ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  aria-disabled={project.github === "#"}
                >
                  <Github className="h-4 w-4" />
                  {t({ en: "Source (private)", tr: "Kaynak (özel)" })}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Block({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-6">
      <SubTitle icon={Icon}>{title}</SubTitle>
      <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}

function SubTitle({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <h4 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-ink">
      <Icon className="h-4 w-4 text-brand" />
      {children}
    </h4>
  );
}
