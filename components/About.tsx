"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import {
  Briefcase,
  Code2,
  GraduationCap,
  MapPin,
  Volume2,
} from "lucide-react";
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
  STATS,
} from "@/data/portfolio";
import {
  CountUp,
  EASE_EXPO,
  SectionHeading,
  SpotlightCard,
} from "./MotionPrimitives";

export default function About() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

  const speakName = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(PROFILE.shortName);
    utterance.lang = "id-ID";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        <SectionHeading
          index="02"
          eyebrow="About Me"
          title="Background"
          accentTitle="& Craft"
          subtitle="Perjalanan belajar dari bangku RPL hingga magang sebagai QA & Web Developer serta pameran game 3D."
        />

        {/* Top Bento Row: Bio Card + Education */}
        <div className="mb-5 grid gap-5 lg:grid-cols-12">
          {/* Bio Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
            className="lg:col-span-8"
          >
            <SpotlightCard className="h-full rounded-[1.5rem] border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-6 backdrop-blur-sm sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
                {/* Avatar */}
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#e63946] shadow-lg sm:h-28 sm:w-28">
                  <Image
                    src="/images/profile.png"
                    alt={PROFILE.fullName}
                    fill
                    sizes="112px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Copy */}
                <div className="flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[var(--fg)]">
                      {PROFILE.fullName}
                    </h3>
                    <button
                      type="button"
                      onClick={speakName}
                      aria-label="Pronounce name: Fahri"
                      className="group/speak inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                    >
                      <span>{PROFILE.phonetic}</span>
                      <Volume2
                        size={12}
                        className={
                          isSpeaking
                            ? "text-[var(--accent)]"
                            : "transition-transform group-hover/speak:scale-110"
                        }
                      />
                      {isSpeaking && (
                        <span className="flex items-end gap-[2px] pl-0.5">
                          {[0, 1, 2].map((i) => (
                            <span
                              key={i}
                              className="inline-block w-[2px] rounded-full bg-[var(--accent)]"
                              style={{
                                animation: `soundbar 0.55s ease-in-out ${
                                  i * 0.14
                                }s infinite alternate`,
                              }}
                            />
                          ))}
                        </span>
                      )}
                    </button>
                  </div>

                  <div className="space-y-3 text-sm leading-7 text-[var(--fg-muted)]">
                    <p>
                      Saya merupakan lulusan{" "}
                      <strong className="font-semibold text-[var(--fg)]">
                        {EDUCATION.school}
                      </strong>{" "}
                      jurusan komputer &amp; informatika dengan pengalaman magang
                      sebagai{" "}
                      <strong className="font-semibold text-[var(--fg)]">
                        Quality Assurance
                      </strong>{" "}
                      dan{" "}
                      <strong className="font-semibold text-[var(--fg)]">
                        Web Developer
                      </strong>{" "}
                      di IMP Studio Indonesia.
                    </p>
                    <p>
                      Fokus utama saya berada di pengembangan aplikasi dengan{" "}
                      <strong className="font-semibold text-[var(--fg)]">
                        Laravel, React, dan Flutter
                      </strong>
                      , software testing, serta pembuatan game 3D menggunakan{" "}
                      <strong className="font-semibold text-[var(--fg)]">
                        Unity
                      </strong>{" "}
                      yang telah dipamerkan sebanyak{" "}
                      <strong className="font-semibold text-[var(--accent)]">
                        3 kali
                      </strong>{" "}
                      pada pameran sekolah.
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Education Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_EXPO }}
            className="lg:col-span-4"
          >
            <SpotlightCard className="flex h-full flex-col justify-between rounded-[1.5rem] border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-6 backdrop-blur-sm sm:p-7">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[var(--accent)]">
                    <GraduationCap size={18} />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                    Education
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--fg)]">
                  {EDUCATION.school}
                </h3>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">
                  {EDUCATION.major}
                </p>
                <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-subtle)]">
                  <MapPin size={12} />
                  {EDUCATION.location}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                  {EDUCATION.period}
                </span>
                <span className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                  {EDUCATION.score}
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Stats Strip */}
        <div className="mb-20 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: EASE_EXPO }}
              className="group relative overflow-hidden rounded-[1.25rem] border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-5 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-7"
            >
              <div className="mb-1 font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.04em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Experience Timeline with scroll-drawn vertical rail */}
        <div className="mb-20 sm:mb-24">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[var(--accent)]">
              <Briefcase size={16} />
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[var(--fg)]">
              Experience
            </h3>
          </div>

          <div ref={timelineRef} className="relative pl-8 sm:pl-10">
            {/* Static background rail — mathematically centered at x=10px */}
            <div
              aria-hidden
              className="absolute bottom-2 left-[10px] top-2 w-[2px] -translate-x-1/2 rounded-full bg-[var(--border-strong)]"
            />
            {/* Animated scroll-drawn crimson rail */}
            <motion.div
              aria-hidden
              style={{ scaleY: lineScaleY }}
              className="absolute bottom-2 left-[10px] top-2 w-[2px] -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-[var(--accent)] via-[#ff6b77] to-[var(--accent)]/40"
            />

            <div className="space-y-6">
              {EXPERIENCES.map((exp, i) => (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.08,
                    ease: EASE_EXPO,
                  }}
                  className="relative"
                >
                  {/* Node marker — centered directly on rail x=10px */}
                  <span
                    aria-hidden
                    className={[
                      "absolute -left-[22px] top-6 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[var(--bg)] sm:-left-[30px]",
                      exp.current
                        ? "bg-[var(--accent)] shadow-[0_0_16px_rgba(230,57,70,0.65)]"
                        : "bg-[var(--fg-subtle)]",
                    ].join(" ")}
                  />

                  <div className="rounded-[1.25rem] border border-[var(--border)] bg-[var(--bg-elevated)]/75 p-5 backdrop-blur-sm transition-all duration-300 hover:border-[var(--border-strong)] sm:p-6">
                    <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--fg)]">
                            {exp.role}
                          </h4>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              Active
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                          {exp.company}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="font-mono text-[11px] font-medium text-[var(--fg-muted)]">
                          {exp.period}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
                          {exp.type}
                        </p>
                      </div>
                    </div>

                    <p className="mb-4 text-sm leading-7 text-[var(--fg-muted)]">
                      {exp.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-2.5 py-1 font-mono text-[10px] text-[var(--fg-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Bento Grid */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[var(--accent)]">
              <Code2 size={16} />
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-[var(--fg)]">
              Skills &amp; Stack
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {SKILL_GROUPS.map((group, gi) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: gi * 0.06,
                  ease: EASE_EXPO,
                }}
              >
                <SpotlightCard
                  spotlightColor={`${group.dot}22`}
                  className="h-full rounded-[1.25rem] border border-[var(--border)] bg-[var(--bg-elevated)]/75 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${group.accent}`}
                    >
                      {group.label}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
                      {group.code}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -2, scale: 1.04 }}
                        transition={{ duration: 0.18 }}
                        className="cursor-default rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/80 px-2.5 py-1.5 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
