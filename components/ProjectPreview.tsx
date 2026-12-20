"use client";

import Image from "next/image";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  Layers,
  MessageCircle,
  Radio,
  Repeat2,
  Share2,
  Sparkles,
} from "lucide-react";
import type { FeaturedProject } from "@/data/portfolio";

/** Crafted miniature UI mockups for software projects without screenshot PNGs */
function SispemTBMockup() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0b1324] via-[#0f1c38] to-[#0a1020] p-3 text-white sm:p-4">
      <div className="flex items-center justify-between gap-2 pt-7">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 sm:h-7 sm:w-7">
            <Layers size={13} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[10.5px] font-semibold leading-none sm:text-[11px]">
              SispemTB
            </p>
            <p className="mt-0.5 font-mono text-[8.5px] text-white/45 sm:text-[9px]">
              Lab Booking API
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[8.5px] text-emerald-400">
          ● LIVE
        </span>
      </div>

      <div className="my-auto space-y-1.5 py-2">
        {[
          { lab: "Lab RPL 01", time: "08:00 – 10:30", ok: true },
          { lab: "Lab Multimedia", time: "10:45 – 12:15", ok: true },
          { lab: "Lab Game Dev", time: "13:00 – 15:00", ok: false },
        ].map((row, idx) => (
          <div
            key={row.lab}
            className={`${idx === 2 ? "hidden min-[400px]:flex" : "flex"} items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 backdrop-blur-sm`}
          >
            <div className="min-w-0">
              <p className="truncate text-[10px] font-medium text-white/90 sm:text-[11px]">
                {row.lab}
              </p>
              <p className="font-mono text-[8px] text-white/45 sm:text-[9px]">
                {row.time}
              </p>
            </div>
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[8.5px] sm:px-2 ${
                row.ok
                  ? "bg-blue-500/20 text-blue-300"
                  : "bg-amber-500/20 text-amber-300"
              }`}
            >
              {row.ok ? <CheckCircle2 size={9} /> : <Clock size={9} />}
              {row.ok ? "OK" : "Wait"}
            </span>
          </div>
        ))}
      </div>

      <div className="hidden items-center justify-between border-t border-white/[0.07] pt-2 font-mono text-[8.5px] text-white/45 sm:flex sm:text-[9px]">
        <span>Laravel REST · Flutter</span>
        <span>MySQL</span>
      </div>
    </div>
  );
}

function OverlayMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#061813] via-[#09241c] to-[#040d0a] p-3 text-white sm:p-4">
      {/* Decorative grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.22) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 pt-7">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-red-500/90 px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-wider text-white">
          <Radio size={9} />
          On Air
        </span>
        <span className="rounded-md border border-emerald-400/30 bg-black/40 px-2 py-0.5 font-mono text-[8.5px] text-emerald-300">
          00:14:28
        </span>
      </div>

      {/* Simulated lower third */}
      <div className="relative z-10 mt-auto space-y-1.5">
        <div className="max-w-[92%] overflow-hidden rounded-lg border border-emerald-400/30 bg-black/55 backdrop-blur-md">
          <div className="flex items-stretch">
            <div className="w-1.5 shrink-0 bg-emerald-400" />
            <div className="min-w-0 px-2.5 py-1.5 sm:px-3 sm:py-2">
              <p className="truncate font-mono text-[8px] uppercase tracking-[0.14em] text-emerald-300">
                Kajian Rutin · RISMA
              </p>
              <p className="truncate text-[10.5px] font-semibold leading-tight text-white sm:text-[11px]">
                Menjaga Niat di Era Digital
              </p>
            </div>
          </div>
        </div>

        {/* Running ticker */}
        <div className="truncate rounded-md bg-emerald-500/20 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-emerald-200">
          ● Selamat datang di siaran langsung kajian
        </div>
      </div>
    </div>
  );
}

function WebMasjidMockup() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1b1407] via-[#261c0a] to-[#0f0b04] p-3 text-white sm:p-4">
      <div className="flex items-center justify-between gap-2 pt-7">
        <div className="min-w-0">
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-amber-400">
            Masjid Portal
          </p>
          <p className="mt-0.5 truncate text-[11px] font-semibold sm:text-xs">
            DKM Nurul Huda
          </p>
        </div>
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400 sm:h-7 sm:w-7">
          <Calendar size={13} />
        </div>
      </div>

      <div className="my-auto grid grid-cols-3 gap-1.5 py-2">
        {[
          { name: "Subuh", time: "04:32" },
          { name: "Dzuhur", time: "11:58" },
          { name: "Ashar", time: "15:18" },
          { name: "Maghrib", time: "18:04" },
          { name: "Isya", time: "19:16" },
          { name: "Jumat", time: "12:00" },
        ].map((p) => (
          <div
            key={p.name}
            className="rounded-lg border border-amber-200/10 bg-white/[0.04] px-1.5 py-1.5 text-center sm:p-2"
          >
            <p className="truncate text-[8.5px] text-amber-200/65 sm:text-[9px]">
              {p.name}
            </p>
            <p className="font-mono text-[9.5px] font-semibold text-amber-300 sm:text-[10px]">
              {p.time}
            </p>
          </div>
        ))}
      </div>

      <div className="hidden items-center justify-between border-t border-white/[0.07] pt-2 font-mono text-[8.5px] text-white/45 sm:flex sm:text-[9px]">
        <span>Responsive Web UI</span>
        <span>HTML · CSS · JS</span>
      </div>
    </div>
  );
}

function XThreadsMockup() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071824] via-[#0a2338] to-[#060f1a] p-3 pt-10 text-white sm:p-4 sm:pt-11">
      <div className="w-full max-w-[240px] rounded-2xl border border-white/15 bg-black/45 p-3 shadow-2xl backdrop-blur-md">
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/25 text-sky-300">
              <Sparkles size={12} />
            </div>
            <div>
              <p className="text-[10px] font-semibold leading-none">xthreads</p>
              <p className="font-mono text-[8px] text-white/45">@riifahri · 2m</p>
            </div>
          </div>
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
        </div>

        <p className="mb-2.5 text-[10px] leading-relaxed text-white/80">
          Building clean, buttery-smooth social UI components in Flutter &amp;
          Dart.
        </p>

        <div className="flex items-center gap-3 border-t border-white/[0.08] pt-2 text-white/45">
          <Heart size={11} className="text-rose-400" />
          <MessageCircle size={11} />
          <Repeat2 size={11} />
          <Share2 size={11} className="ml-auto" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreview({
  project,
  className = "",
  priority = false,
}: {
  project: FeaturedProject;
  className?: string;
  priority?: boolean;
}) {
  if (project.image) {
    return (
      <div className={`relative overflow-hidden bg-black/40 ${className}`}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 transition-opacity duration-500 group-hover:opacity-75"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
        {project.previewKey === "sispemtb" && <SispemTBMockup />}
        {project.previewKey === "overlay" && <OverlayMockup />}
        {project.previewKey === "web-masjid" && <WebMasjidMockup />}
        {project.previewKey === "xthreads" && <XThreadsMockup />}
      </div>
    </div>
  );
}
