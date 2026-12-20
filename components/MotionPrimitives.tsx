"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

export const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Thin top scroll progress hairline powered by Framer Motion spring physics */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#e63946] via-[#ff6b77] to-[#e63946]"
    />
  );
}

/** Ambient soft cursor glow (desktop fine pointers only) */
export function CursorGlow() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const smoothX = useSpring(x, { stiffness: 120, damping: 26, mass: 0.4 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 26, mass: 0.4 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("pointermove", handleMove);
    };
  }, [x, y]);

  const background = useMotionTemplate`radial-gradient(480px circle at ${smoothX}px ${smoothY}px, var(--accent-glow), transparent 70%)`;

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ background }}
      className="pointer-events-none fixed inset-0 z-0 opacity-60 transition-opacity duration-500"
    />
  );
}

/** Card with silky pointer-tracking radial spotlight surface */
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
  id?: string;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(230, 57, 70, 0.12)",
  onClick,
  id,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 68%)`;

  return (
    <div
      ref={ref}
      id={id}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden ${onClick ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]" : ""} ${className}`}
    >
      <motion.div
        aria-hidden
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0"
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}

/** Tactile magnetic pull wrapper for primary CTAs and icon buttons */
export function Magnetic({
  children,
  className = "",
  strength = 0.28,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.35 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Masked editorial line reveal */
export function LineReveal({
  children,
  delay = 0,
  className = "",
  once = true,
  inView = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
  inView?: boolean;
}) {
  if (inView) {
    return (
      <span className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}>
        <motion.span
          className="block"
          initial={{ y: "105%", opacity: 0.001 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once, margin: "-60px" }}
          transition={{ duration: 0.78, delay, ease: EASE_EXPO }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "108%", opacity: 0.001 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Editorial section heading with index number */
export function SectionHeading({
  index,
  eyebrow,
  title,
  accentTitle,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accentTitle?: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
      <div>
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-subtle)]"
        >
          <span className="text-[var(--accent)]">{index}</span>
          <span className="h-px w-8 bg-[var(--border-strong)]" />
          <span>{eyebrow}</span>
        </motion.div>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[var(--fg)]">
          <LineReveal inView delay={0.05}>
            {title}{" "}
            {accentTitle ? (
              <span className="text-[var(--accent)]">{accentTitle}</span>
            ) : null}
          </LineReveal>
        </h2>
      </div>
      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_EXPO }}
          className="max-w-sm text-sm leading-6 text-[var(--fg-muted)] md:text-right"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}

/** Smooth counting statistic */
export function CountUp({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.35,
      ease: EASE_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="tnum">
      {display}
      {suffix}
    </span>
  );
}

/** Safe client-hydrated live local clock for Depok (WIB) */
export function DepokClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(formatter.format(new Date()));
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  if (!time) {
    return (
      <span className={`font-mono text-[11px] tnum ${className}`}>
        IDN · --:--
      </span>
    );
  }

  return (
    <span className={`font-mono text-[11px] tnum ${className}`}>
      DEPOK · {time} WIB
    </span>
  );
}
