"use client";

import { PROFILE } from "@/data/portfolio";

export default function MarqueeBand() {
  const items = PROFILE.marqueeItems;

  return (
    <div
      aria-hidden
      className="marquee-wrapper relative overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)]/40 py-5 backdrop-blur-sm"
    >
      {/* Left & right soft edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg)] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg)] to-transparent sm:w-28" />

      <div className="animate-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
            {items.map((item) => (
              <div
                key={`${dup}-${item}`}
                className="flex items-center gap-8 sm:gap-12"
              >
                <span className="whitespace-nowrap font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em] text-[var(--fg-muted)] transition-colors duration-300 hover:text-[var(--fg)] sm:text-xl">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]/60" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
