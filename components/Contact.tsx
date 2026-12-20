"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import {
  DepokClock,
  EASE_EXPO,
  LineReveal,
  Magnetic,
  SpotlightCard,
} from "./MotionPrimitives";

const SOCIALS = [
  {
    id: "linkedin",
    href: PROFILE.linkedin,
    icon: <Linkedin size={17} />,
    label: "LinkedIn",
  },
  {
    id: "github",
    href: PROFILE.github,
    icon: <Github size={17} />,
    label: "GitHub",
  },
  {
    id: "mail",
    href: `mailto:${PROFILE.email}`,
    icon: <Mail size={17} />,
    label: "Email",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const el = document.createElement("textarea");
      el.value = PROFILE.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          className="mb-8 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-subtle)]"
        >
          <span className="text-[var(--accent)]">04</span>
          <span className="h-px w-8 bg-[var(--border-strong)]" />
          <span>Get In Touch</span>
        </motion.div>

        {/* Big CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: EASE_EXPO }}
        >
          <SpotlightCard
            spotlightColor="rgba(230, 57, 70, 0.16)"
            className="rounded-[1.5rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)]/85 p-5 backdrop-blur-xl sm:rounded-[2rem] sm:p-10 md:p-14 lg:p-16"
          >
            {/* Accent top line */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/60 to-transparent"
            />

            <div className="grid items-end gap-8 sm:gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="mb-5 font-[family-name:var(--font-display)] text-[clamp(1.95rem,6.2vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.038em] text-[var(--fg)]">
                  <LineReveal inView delay={0.05}>
                    Let&apos;s Build
                  </LineReveal>
                  <LineReveal inView delay={0.14}>
                    Something{" "}
                    <span className="text-[var(--accent)]">Memorable.</span>
                  </LineReveal>
                </h2>

                <p className="mb-8 max-w-xl text-sm leading-7 text-[var(--fg-muted)] sm:mb-9 sm:text-[15px]">
                  Terbuka untuk kesempatan magang, full-time, freelance, maupun
                  kolaborasi pengembangan website, aplikasi mobile, dan game 3D.
                  Kirim email langsung atau salin alamat di bawah ini.
                </p>

                {/* Primary actions */}
                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Magnetic className="w-full sm:w-auto">
                    <a
                      id="contact-email"
                      href={`mailto:${PROFILE.email}`}
                      className="group inline-flex w-full max-w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 text-[13px] font-semibold text-white shadow-[0_10px_32px_rgba(230,57,70,0.34)] transition-all duration-300 hover:bg-[#c81e2c] hover:shadow-[0_14px_44px_rgba(230,57,70,0.5)] sm:w-auto sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-[15px]"
                    >
                      <Mail size={16} className="shrink-0" />
                      <span className="min-w-0 truncate">{PROFILE.email}</span>
                      <ArrowUpRight
                        size={16}
                        className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </Magnetic>

                  <Magnetic className="w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] sm:w-auto sm:py-3.5"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="copied"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="inline-flex items-center gap-1.5 text-emerald-500"
                          >
                            <Check size={15} />
                            Copied!
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.7, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="inline-flex items-center gap-1.5"
                          >
                            <Copy size={14} />
                            Copy Email
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </Magnetic>
                </div>
              </div>

              {/* Right Column: Secondary CV & Socials */}
              <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
                <a
                  id="contact-resume"
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>Download Resume (PDF)</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <div className="flex items-center gap-2.5">
                  {SOCIALS.map((s) => (
                    <Magnetic key={s.id} strength={0.35}>
                      <a
                        id={s.id}
                        href={s.href}
                        target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={
                          s.href.startsWith("mailto:")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        aria-label={s.label}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/80 text-[var(--fg-muted)] transition-all duration-200 hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                      >
                        {s.icon}
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Minimal Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 text-center text-xs text-[var(--fg-subtle)] md:flex-row md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:justify-start">
            <span className="font-[family-name:var(--font-display)] font-semibold text-[var(--fg)]">
              {PROFILE.brand}
              <span className="text-[var(--accent)]">.</span>
            </span>
            <span>·</span>
            <span>
              Designed &amp; crafted by{" "}
              <span className="font-medium text-[var(--fg-muted)]">
                {PROFILE.fullName}
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <DepokClock className="text-[var(--fg-subtle)]" />
            <span>© {new Date().getFullYear()}</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
