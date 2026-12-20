"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { EASE_EXPO, LineReveal, Magnetic } from "./MotionPrimitives";

const SOCIALS = [
  {
    id: "hero-li",
    label: "LinkedIn",
    href: PROFILE.linkedin,
    icon: <Linkedin size={17} />,
  },
  {
    id: "hero-gh",
    label: "GitHub",
    href: PROFILE.github,
    icon: <Github size={17} />,
  },
  {
    id: "hero-mail",
    label: "Email",
    href: `mailto:${PROFILE.email}`,
    icon: <Mail size={17} />,
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);

    const mq = window.matchMedia("(min-width: 1024px)");
    const syncDesktop = () => setIsDesktop(mq.matches);
    syncDesktop();
    mq.addEventListener("change", syncDesktop);

    return () => {
      window.clearInterval(id);
      mq.removeEventListener("change", syncDesktop);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 56 : 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? -40 : 0]);
  const cardRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isDesktop ? 2.5 : 0]
  );
  const sectionOpacity = useTransform(
    scrollYProgress,
    [0, 0.9],
    [1, isDesktop ? 0.2 : 0.85]
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle hero radial flare behind portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[5%] top-[18%] h-[420px] w-[420px] rounded-full opacity-50 blur-[120px] dark:opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(230,57,70,0.28) 0%, transparent 70%)",
        }}
      />

      <motion.div
        style={{ opacity: sectionOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 md:px-10"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Editorial Typography */}
          <motion.div
            style={{ y: textY }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: EASE_EXPO }}
              className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/75 px-3.5 py-1.5 backdrop-blur-md sm:mb-7 sm:gap-2.5 sm:px-4"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--fg-muted)] sm:text-[11px] sm:tracking-[0.14em]">
                Available for Work · Depok, ID
              </span>
            </motion.div>

            {/* Giant Name Headline */}
            <h1 className="mb-5 font-[family-name:var(--font-display)] text-[clamp(2.15rem,8.4vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.038em] text-[var(--fg)] sm:mb-6">
              <LineReveal delay={0.12}>Muhammad</LineReveal>
              <LineReveal delay={0.22}>
                Fahri{" "}
                <span className="relative inline-block text-[var(--accent)]">
                  Ramadhan
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.85, delay: 0.72, ease: EASE_EXPO }}
                    className="absolute -bottom-1 left-0 hidden h-[3px] w-full origin-left rounded-full bg-[var(--accent)]/60 sm:block"
                  />
                </span>
                <span className="text-[var(--accent)]">.</span>
              </LineReveal>
            </h1>

            {/* Smooth Rotating Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: EASE_EXPO }}
              className="mb-5 flex flex-wrap items-center justify-center gap-2 text-base sm:gap-2.5 sm:text-lg lg:justify-start"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg-subtle)] sm:text-xs sm:tracking-[0.18em]">
                Role /
              </span>
              <div className="relative flex h-8 w-full max-w-[240px] items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-3 sm:w-auto sm:min-w-[215px] lg:justify-start">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.roles[roleIndex]}
                    initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.42, ease: EASE_EXPO }}
                    className="whitespace-nowrap font-[family-name:var(--font-display)] text-sm font-semibold tracking-[-0.01em] text-[var(--fg)] sm:text-[15px]"
                  >
                    {PROFILE.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Concise Bio */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46, ease: EASE_EXPO }}
              className="mx-auto mb-9 max-w-[520px] text-[15px] leading-7 text-[var(--fg-muted)] sm:text-base lg:mx-0"
            >
              {PROFILE.heroSummary}
            </motion.p>

            {/* CTAs + Socials */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.56, ease: EASE_EXPO }}
              className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
            >
              <Magnetic className="w-full sm:w-auto">
                <a
                  href="#projects"
                  id="hero-work"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(230,57,70,0.32)] transition-all duration-300 hover:bg-[#c81e2c] hover:shadow-[0_14px_40px_rgba(230,57,70,0.48)] sm:w-auto"
                >
                  Explore Work
                  <ArrowDownRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </a>
              </Magnetic>

              <Magnetic className="w-full sm:w-auto">
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-cv"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/75 px-6 py-3.5 text-sm font-medium text-[var(--fg)] backdrop-blur-md transition-all duration-300 hover:border-[var(--accent)]/50 hover:text-[var(--accent)] sm:w-auto"
                >
                  <Download size={15} />
                  Download CV
                </a>
              </Magnetic>

              <div className="flex items-center justify-center gap-2 pt-1 sm:pt-0 lg:pl-1">
                {SOCIALS.map((social) => (
                  <Magnetic key={social.id} strength={0.35}>
                    <a
                      id={social.id}
                      href={social.href}
                      target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={
                        social.href.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/75 text-[var(--fg-muted)] backdrop-blur-md transition-all duration-200 hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      {social.icon}
                    </a>
                  </Magnetic>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Magazine Cover Portrait Card */}
          <motion.div
            style={{ y: cardY, rotate: cardRotate }}
            className="mx-auto mt-2 w-full max-w-[290px] px-1 sm:max-w-[340px] sm:px-0 lg:col-span-5 lg:ml-auto lg:mr-0 lg:mt-0 lg:max-w-[390px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.28, ease: EASE_EXPO }}
              className="group relative"
            >
              {/* Subtle offset backing frame */}
              <div
                aria-hidden
                className="absolute -inset-2.5 rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)]/40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:translate-y-1.5"
              />

              {/* Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-[var(--border-strong)] bg-[#e63946] shadow-[0_32px_90px_rgba(0,0,0,0.28)]">
                <Image
                  src="/images/profile.png"
                  alt="Muhammad Fahri Ramadhan"
                  fill
                  priority
                  sizes="(max-width: 768px) 340px, 400px"
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />

                {/* Editorial vignette for cohesive mood */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15" />

                {/* Top corner editorial tags */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/90">
                  <span className="rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-md">
                    PORT. 2026
                  </span>
                  <span className="rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-md">
                    06°24&apos;S
                  </span>
                </div>

                {/* Bottom info plate */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between rounded-2xl border border-white/15 bg-black/45 p-3.5 text-white backdrop-blur-xl">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
                      Software & Game Dev
                    </p>
                    <p className="mt-0.5 font-[family-name:var(--font-display)] text-sm font-semibold">
                      RiiFahri Studio
                    </p>
                  </div>
                  <a
                    href="#about"
                    aria-label="Scroll to About section"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 hover:bg-[var(--accent)]"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              {/* Floating badge chip */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                transition={{
                  opacity: { delay: 0.9, duration: 0.5 },
                  x: { delay: 0.9, duration: 0.6, ease: EASE_EXPO },
                  y: { delay: 1.2, duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute -left-3 bottom-24 hidden items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 px-3.5 py-2 shadow-xl backdrop-blur-xl sm:flex lg:-left-5"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="font-mono text-[11px] font-medium text-[var(--fg)]">
                  3× Game Exhibition
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom hero scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.7 }}
          className="mt-14 hidden items-center justify-between border-t border-[var(--border)] pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-subtle)] md:flex"
        >
          <span>Fullstack Web · Mobile · Unity 3D</span>
          <a
            href="#projects"
            id="hero-scroll"
            className="group flex items-center gap-2 transition-colors hover:text-[var(--fg)]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
