"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Lightbulb,
  Loader2,
  X,
} from "lucide-react";
import {
  CERTIFICATES,
  type CertificateGroup,
  type CertificateItem,
} from "@/data/portfolio";
import {
  getDriveDownloadUrl,
  getDrivePreviewUrl,
  getDriveThumbnailUrl,
} from "@/lib/gdrive";
import {
  EASE_EXPO,
  SectionHeading,
  SpotlightCard,
} from "./MotionPrimitives";

const FILTERS: { id: CertificateGroup; label: string }[] = [
  { id: "all", label: "All" },
  { id: "certification", label: "Certifications" },
  { id: "webinar", label: "Webinars" },
];

function CertificateThumbnail({ cert }: { cert: CertificateItem }) {
  const thumbUrl = getDriveThumbnailUrl(cert.driveUrl, 1000);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!thumbUrl || failed) {
    const isWebinar = cert.group === "webinar";
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center"
        style={{
          background: `radial-gradient(circle at 20% 10%, ${cert.accent}28, transparent 60%), linear-gradient(145deg, var(--bg-subtle), var(--bg-elevated))`,
        }}
      >
        {/* Subtle decorative frame */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-2.5 rounded-[0.85rem] border border-dashed opacity-25"
          style={{ borderColor: cert.accent }}
        />
        <div
          className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl border"
          style={{
            borderColor: `${cert.accent}40`,
            backgroundColor: `${cert.accent}18`,
            color: cert.accent,
          }}
        >
          {isWebinar ? <Lightbulb size={20} /> : <Award size={20} />}
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
          {cert.issuer}
        </p>
        <p className="mt-1 line-clamp-2 max-w-[230px] font-[family-name:var(--font-display)] text-[13px] font-semibold leading-snug text-[var(--fg)]">
          {cert.title}
        </p>
        <span className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-2.5 py-0.5 font-mono text-[9px] text-[var(--fg-muted)]">
          <FileText size={10} />
          {cert.driveUrl ? "Click to preview" : "Link pending"}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[var(--bg-subtle)]">
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[var(--bg-subtle)] via-[var(--bg-elevated)] to-[var(--bg-subtle)]" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbUrl}
        alt={cert.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
      />
    </div>
  );
}

export default function Certificates() {
  const [filter, setFilter] = useState<CertificateGroup>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const visibleCerts =
    filter === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.group === filter);

  const selected =
    selectedIndex !== null ? visibleCerts[selectedIndex] ?? null : null;
  const previewUrl =
    selected && selected.driveUrl ? getDrivePreviewUrl(selected.driveUrl) : null;
  const downloadUrl =
    selected && selected.driveUrl
      ? getDriveDownloadUrl(selected.driveUrl)
      : null;

  const openCert = (idx: number) => {
    setIframeLoaded(false);
    setSelectedIndex(idx);
  };

  const handleFilterChange = (next: CertificateGroup) => {
    setFilter(next);
    setSelectedIndex(null);
  };

  const goPrev = () => {
    if (selectedIndex === null || visibleCerts.length === 0) return;
    setIframeLoaded(false);
    setSelectedIndex(
      (selectedIndex - 1 + visibleCerts.length) % visibleCerts.length
    );
  };

  const goNext = () => {
    if (selectedIndex === null || visibleCerts.length === 0) return;
    setIframeLoaded(false);
    setSelectedIndex((selectedIndex + 1) % visibleCerts.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setIframeLoaded(false);
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCerts.length) % visibleCerts.length
        );
      }
      if (e.key === "ArrowRight") {
        setIframeLoaded(false);
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleCerts.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, visibleCerts.length]);

  const certCount = CERTIFICATES.filter((c) => c.group === "certification").length;
  const webinarCount = CERTIFICATES.filter((c) => c.group === "webinar").length;

  return (
    <section
      id="certificates"
      className="relative overflow-hidden py-24 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        <SectionHeading
          index="03"
          eyebrow="Credentials"
          title="Licenses &"
          accentTitle="Certificates"
          subtitle="Sertifikasi resmi, kompetensi keahlian, magang, serta rangkaian webinar game development."
        />

        {/* Animated Filter Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div
            role="tablist"
            aria-label="Filter certificates"
            className="no-scrollbar inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-1 backdrop-blur-md"
          >
            {FILTERS.map((f) => {
              const isActive = filter === f.id;
              const count =
                f.id === "all"
                  ? CERTIFICATES.length
                  : f.id === "certification"
                    ? certCount
                    : webinarCount;

              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(f.id)}
                  className={[
                    "relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors duration-200 sm:px-4 sm:py-2 sm:text-[13px]",
                    isActive
                      ? "text-white"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                  ].join(" ")}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cert-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_4px_16px_rgba(230,57,70,0.35)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {f.label}
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? "text-white/80" : "text-[var(--fg-subtle)]"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
            Showing {visibleCerts.length} / {CERTIFICATES.length}
          </span>
        </div>

        {/* 3-Column Bento Grid on desktop, 2-col on tablet */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCerts.map((cert, i) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(i * 0.04, 0.28),
                  ease: EASE_EXPO,
                  layout: { duration: 0.4, ease: EASE_EXPO },
                }}
              >
                <SpotlightCard
                  id={cert.id}
                  spotlightColor={`${cert.accent}22`}
                  onClick={() => openCert(i)}
                  className="h-full cursor-pointer rounded-[1.5rem] border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-3 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
                >
                  <div className="flex h-full flex-col">
                    {/* Drive Thumbnail Frame */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.1rem] border border-[var(--border)]">
                      <CertificateThumbnail cert={cert} />

                      {/* Top badges in flex row (never overlap) */}
                      <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: cert.accent }}
                          />
                          <span className="truncate">{cert.category}</span>
                        </div>

                        <div className="shrink-0 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[9.5px] text-white/90 backdrop-blur-md">
                          {cert.year}
                        </div>
                      </div>

                      {/* Hover Preview Pill */}
                      {cert.driveUrl && (
                        <div className="absolute bottom-2.5 right-2.5 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold text-black opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <Eye size={11} />
                          Preview
                        </div>
                      )}
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-1 flex-col justify-between p-2.5 pt-3.5 sm:p-3">
                      <div>
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                            {cert.issuer}
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-[var(--fg-subtle)]">
                            {cert.index}
                          </span>
                        </div>

                        <h3 className="mb-1.5 line-clamp-2 font-[family-name:var(--font-display)] text-[16px] font-bold leading-snug tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                          {cert.title}
                        </h3>

                        <p className="mb-3 flex items-center gap-1.5 font-mono text-[10px] text-[var(--fg-subtle)]">
                          <Calendar size={10} />
                          <span>
                            Issued {cert.issued}
                            {cert.expires ? ` · Exp ${cert.expires}` : ""}
                          </span>
                        </p>

                        {cert.skills && cert.skills.length > 0 && (
                          <div className="mb-3 flex flex-wrap gap-1">
                            {cert.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/80 px-2 py-0.5 font-mono text-[9.5px] text-[var(--fg-muted)]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-auto flex items-center justify-between border-t border-[var(--border)] pt-2.5">
                        {cert.driveUrl ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg)]">
                              <FileText size={11} />
                              Preview
                            </span>
                            <a
                              href={cert.driveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-mono text-[10.5px] font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
                            >
                              Drive
                              <ArrowUpRight size={12} />
                            </a>
                          </>
                        ) : (
                          <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
                            Link Drive menyusul
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Google Drive Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.34, ease: EASE_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-y-auto rounded-[1.5rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_32px_100px_rgba(0,0,0,0.6)] sm:rounded-[1.75rem]"
            >
              {/* Modal Header */}
              <div className="flex flex-col-reverse gap-3 border-b border-[var(--border)] px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-subtle)] sm:tracking-[0.16em]">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: selected.accent }}
                    />
                    <span>{selected.category}</span>
                    <span>·</span>
                    <span>{selected.issuer}</span>
                    <span>·</span>
                    <span>
                      {selected.issued}
                      {selected.expires ? ` – ${selected.expires}` : ""}
                    </span>
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="font-[family-name:var(--font-display)] text-base font-bold leading-snug text-[var(--fg)] sm:text-xl"
                  >
                    {selected.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous certificate"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next certificate"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close certificate preview"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Embedded Drive Viewer OR Pending State */}
              {previewUrl ? (
                <div className="relative h-[58svh] min-h-[340px] w-full bg-black/90 sm:h-[64svh]">
                  {!iframeLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/60">
                      <Loader2
                        size={24}
                        className="animate-spin text-[var(--accent)]"
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                        Loading Google Drive preview…
                      </span>
                    </div>
                  )}

                  <iframe
                    key={selected.id}
                    src={previewUrl}
                    title={selected.title}
                    allow="autoplay"
                    onLoad={() => setIframeLoaded(true)}
                    className={`relative z-10 h-full w-full border-0 transition-opacity duration-300 ${
                      iframeLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center sm:py-20">
                  <div
                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border"
                    style={{
                      borderColor: `${selected.accent}40`,
                      backgroundColor: `${selected.accent}18`,
                      color: selected.accent,
                    }}
                  >
                    {selected.group === "webinar" ? (
                      <Lightbulb size={26} />
                    ) : (
                      <Award size={26} />
                    )}
                  </div>
                  <p className="mb-2 max-w-md text-sm leading-7 text-[var(--fg-muted)]">
                    {selected.desc}
                  </p>
                  <p className="mt-2 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-1.5 font-mono text-[11px] text-[var(--fg-subtle)]">
                    Link Google Drive belum ditambahkan di{" "}
                    <span className="text-[var(--fg)]">data/portfolio.ts</span>
                  </p>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-3.5 sm:px-6">
                <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                  {(selectedIndex ?? 0) + 1} / {visibleCerts.length} · Use ← →
                  keys
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {downloadUrl && (
                    <a
                      href={downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                    >
                      <Download size={13} />
                      Download
                    </a>
                  )}
                  {selected.driveUrl && (
                    <a
                      href={selected.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c81e2c]"
                    >
                      <ExternalLink size={13} />
                      Open in Google Drive
                    </a>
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
