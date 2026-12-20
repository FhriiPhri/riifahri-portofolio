"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Loader2,
  X,
} from "lucide-react";
import { CERTIFICATES, type CertificateItem } from "@/data/portfolio";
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

function CertificateThumbnail({ cert }: { cert: CertificateItem }) {
  const thumbUrl = getDriveThumbnailUrl(cert.driveUrl, 1000);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!thumbUrl || failed) {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center"
        style={{
          background: `radial-gradient(circle at 20% 10%, ${cert.accent}26, transparent 60%), linear-gradient(145deg, var(--bg-subtle), var(--bg-elevated))`,
        }}
      >
        <div
          className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border"
          style={{
            borderColor: `${cert.accent}40`,
            backgroundColor: `${cert.accent}18`,
            color: cert.accent,
          }}
        >
          <Award size={22} />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
          Google Drive Document
        </p>
        <p className="mt-1 line-clamp-2 max-w-[220px] font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--fg)]">
          {cert.title}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-2.5 py-0.5 font-mono text-[9px] text-[var(--fg-muted)]">
          <FileText size={10} />
          Click to preview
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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const selected =
    selectedIndex !== null ? CERTIFICATES[selectedIndex] : null;
  const previewUrl = selected ? getDrivePreviewUrl(selected.driveUrl) : null;
  const downloadUrl = selected ? getDriveDownloadUrl(selected.driveUrl) : null;

  const openCert = (idx: number) => {
    setIframeLoaded(false);
    setSelectedIndex(idx);
  };

  const goPrev = () => {
    if (selectedIndex === null) return;
    setIframeLoaded(false);
    setSelectedIndex(
      (selectedIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length
    );
  };

  const goNext = () => {
    if (selectedIndex === null) return;
    setIframeLoaded(false);
    setSelectedIndex((selectedIndex + 1) % CERTIFICATES.length);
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
            : (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
        );
      }
      if (e.key === "ArrowRight") {
        setIframeLoaded(false);
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % CERTIFICATES.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex]);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden py-24 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        <SectionHeading
          index="03"
          eyebrow="Credentials"
          title="Certificates"
          accentTitle="& Awards"
          subtitle="Sertifikat kompetensi, magang, bahasa, dan webinar yang terhubung langsung ke Google Drive — klik kartu untuk pratinjau penuh."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {CERTIFICATES.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.58,
                delay: i * 0.07,
                ease: EASE_EXPO,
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

                    {/* Top badges */}
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: cert.accent }}
                      />
                      {cert.category}
                    </div>

                    <div className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white/90 backdrop-blur-md">
                      {cert.year}
                    </div>

                    {/* Hover Preview Pill */}
                    <div className="absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-black opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Eye size={12} />
                      Preview
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="flex flex-1 flex-col justify-between p-3 pt-4 sm:p-4">
                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                          {cert.issuer}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
                          {cert.index}
                        </span>
                      </div>
                      <h3 className="mb-1.5 font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] sm:text-xl">
                        {cert.title}
                      </h3>
                      <p className="text-[13px] leading-6 text-[var(--fg-muted)]">
                        {cert.desc}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg)]">
                        <FileText size={12} />
                        Preview via Drive
                      </span>
                      <a
                        href={cert.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
                      >
                        Open
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Tiny helper note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-center font-mono text-[11px] text-[var(--fg-subtle)]"
        >
          Hosted on Google Drive · Pastikan akses file diatur ke{" "}
          <span className="text-[var(--fg-muted)]">
            &ldquo;Anyone with the link can view&rdquo;
          </span>
        </motion.p>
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
              className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_32px_100px_rgba(0,0,0,0.6)]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <div className="mb-1 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: selected.accent }}
                    />
                    <span>{selected.category}</span>
                    <span>·</span>
                    <span>{selected.issuer}</span>
                    <span>·</span>
                    <span>{selected.year}</span>
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="truncate font-[family-name:var(--font-display)] text-lg font-bold text-[var(--fg)] sm:text-xl"
                  >
                    {selected.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2">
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

              {/* Embedded Drive Viewer */}
              <div className="relative h-[58svh] min-h-[340px] w-full bg-black/90 sm:h-[64svh]">
                {!iframeLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/60">
                    <Loader2 size={24} className="animate-spin text-[var(--accent)]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                      Loading Google Drive preview…
                    </span>
                  </div>
                )}

                {previewUrl ? (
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
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-sm text-white/60">
                    Preview tidak tersedia untuk tautan ini.
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-3.5 sm:px-6">
                <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                  {(selectedIndex ?? 0) + 1} / {CERTIFICATES.length} · Use ← → keys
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
                  <a
                    href={selected.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c81e2c]"
                  >
                    <ExternalLink size={13} />
                    Open in Google Drive
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
