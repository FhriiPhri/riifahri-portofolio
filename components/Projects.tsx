"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Gamepad2,
  Github,
  Globe,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  OTHER_PROJECTS,
  type FeaturedProject,
  type ProjectCategory,
} from "@/data/portfolio";
import {
  EASE_EXPO,
  SectionHeading,
  SpotlightCard,
} from "./MotionPrimitives";
import ProjectPreview from "./ProjectPreview";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "games", label: "3D Games" },
  { id: "software", label: "Web & Mobile" },
];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selected, setSelected] = useState<FeaturedProject | null>(null);

  const visibleProjects =
    filter === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  // Close modal with Escape key & lock body scroll when open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-24 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        <SectionHeading
          index="01"
          eyebrow="Selected Work"
          title="Crafted"
          accentTitle="Projects"
          subtitle="Kombinasi game 3D psychological horror di Unity, aplikasi web fullstack, mobile app, hingga broadcast overlay."
        />

        {/* Animated Filter Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div
            role="tablist"
            aria-label="Filter projects"
            className="no-scrollbar inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-1 backdrop-blur-md"
          >
            {FILTERS.map((f) => {
              const isActive = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(f.id)}
                  className={[
                    "relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 sm:px-4 sm:py-2 sm:text-[13px]",
                    isActive
                      ? "text-white"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                  ].join(" ")}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_4px_16px_rgba(230,57,70,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
            Showing {visibleProjects.length} / {FEATURED_PROJECTS.length}
          </span>
        </div>

        {/* Bento Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, i) => {
              // Spacious 2-col on tablet (md/lg); full editorial bento on desktop (xl+)
              const isFlagship = filter === "all" && i < 2;
              const colSpan =
                filter === "all"
                  ? isFlagship
                    ? "xl:col-span-6"
                    : i < 5
                      ? "xl:col-span-4"
                      : "xl:col-span-6"
                  : "xl:col-span-6";

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.52,
                    delay: i * 0.04,
                    ease: EASE_EXPO,
                    layout: { duration: 0.45, ease: EASE_EXPO },
                  }}
                  className={colSpan}
                >
                  <SpotlightCard
                    id={project.id}
                    spotlightColor={`${project.accent}24`}
                    onClick={() => setSelected(project)}
                    className="h-full cursor-pointer rounded-[1.5rem] border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-3 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
                  >
                    <div className="flex h-full flex-col">
                      {/* Visual Preview */}
                      <div
                        className={`relative w-full overflow-hidden rounded-[1.1rem] border border-[var(--border)] ${
                          isFlagship
                            ? "aspect-[16/10]"
                            : project.image
                              ? "aspect-[16/11]"
                              : "aspect-[4/3] sm:aspect-[16/11]"
                        }`}
                      >
                        <ProjectPreview
                          project={project}
                          className="h-full w-full"
                        />

                        {/* Top corner badges in flex row (never overlap) */}
                        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2 sm:inset-x-3 sm:top-3">
                          <div className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md sm:text-[10px]">
                            {project.category === "games" ? (
                              <Gamepad2 size={11} className="shrink-0" />
                            ) : (
                              <Globe size={11} className="shrink-0" />
                            )}
                            <span className="truncate">{project.typeLabel}</span>
                          </div>

                          <div className="shrink-0 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9.5px] text-white/90 backdrop-blur-md sm:text-[10px]">
                            {project.year}
                          </div>
                        </div>

                        {/* Hover open cue */}
                        <div className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight size={16} />
                        </div>
                      </div>

                      {/* Copy */}
                      <div className="flex flex-1 flex-col justify-between p-3 pt-4 sm:p-4">
                        <div>
                          <h3 className="mb-1.5 font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                            {project.title}
                          </h3>
                          <p className="mb-4 line-clamp-2 text-[13.5px] leading-6 text-[var(--fg-muted)]">
                            {project.tagline}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--fg-muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Archive / Other Experiments */}
        <div className="mt-24 sm:mt-28">
          <div className="mb-8 flex items-center justify-between border-b border-[var(--border)] pb-4">
            <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-subtle)]">
              <span className="text-[var(--accent)]">01.B</span>
              <span className="h-px w-6 bg-[var(--border-strong)]" />
              <span>Archive &amp; Experiments</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
              {OTHER_PROJECTS.length} items
            </span>
          </div>

          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {OTHER_PROJECTS.map((item, i) => (
              <motion.div
                key={item.id}
                id={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.04,
                  ease: EASE_EXPO,
                }}
                className="group grid grid-cols-1 gap-2 px-2 py-5 transition-colors duration-200 hover:bg-[var(--bg-elevated)]/60 md:grid-cols-12 md:items-center md:gap-4 md:rounded-xl md:px-4"
              >
                <div className="flex items-center gap-3 md:col-span-4">
                  <span className="shrink-0 font-mono text-[11px] text-[var(--fg-subtle)] transition-colors group-hover:text-[var(--accent)]">
                    {item.index}
                  </span>
                  <h4 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--fg)] transition-transform duration-300 group-hover:translate-x-1">
                    {item.title}
                  </h4>
                </div>

                <p className="text-[13px] leading-6 text-[var(--fg-muted)] md:col-span-5">
                  {item.desc}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 md:col-span-3 md:justify-end">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="ml-1 font-mono text-[10px] text-[var(--fg-subtle)]">
                    {item.year}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.36, ease: EASE_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_32px_100px_rgba(0,0,0,0.55)]"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-[var(--accent)]"
              >
                <X size={18} />
              </button>

              {/* Hero Preview */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)]">
                <ProjectPreview
                  project={selected}
                  priority
                  className="h-full w-full"
                />
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: selected.accent }}
                  />
                  <span>{selected.typeLabel}</span>
                  <span>·</span>
                  <span>{selected.year}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mb-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-3xl"
                >
                  {selected.title}
                </h3>

                <p className="mb-6 text-sm leading-7 text-[var(--fg-muted)] sm:text-[15px]">
                  {selected.desc}
                </p>

                {/* Highlights */}
                <div className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/50 p-4 sm:p-5">
                  <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                    Key Highlights
                  </p>
                  <ul className="space-y-2">
                    {selected.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-[var(--fg)]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: selected.accent }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="mb-7 flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--fg-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  {selected.demo !== "#" && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c81e2c]"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                  {selected.code !== "#" && (
                    <a
                      href={selected.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                    >
                      <Github size={14} />
                      Source Code
                    </a>
                  )}
                  {selected.demo === "#" && selected.code === "#" && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                      Demo &amp; Repository Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
