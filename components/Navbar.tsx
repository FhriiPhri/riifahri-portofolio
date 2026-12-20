"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { PROFILE } from "@/data/portfolio";
import { DepokClock, EASE_EXPO } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);

    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const ids = ["home", "projects", "about", "certificates", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === "home" ? "" : entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE_EXPO }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6"
    >
      <div
        className={[
          "pointer-events-auto flex w-full items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "h-14 max-w-4xl rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] px-4 shadow-[0_12px_40px_rgba(0,0,0,0.16)] backdrop-blur-xl sm:px-5"
            : "h-16 max-w-6xl rounded-full border border-transparent bg-transparent px-2 sm:px-4",
        ].join(" ")}
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2 whitespace-nowrap font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.03em] text-[var(--fg)]"
        >
          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
          </span>
          <span>
            {PROFILE.brand}
            <span className="text-[var(--accent)]">.</span>
          </span>
        </a>

        {/* Live location time (hidden when scrolled pill compacts on medium screens) */}
        {!scrolled && (
          <div className="hidden items-center gap-2 text-[var(--fg-subtle)] lg:flex">
            <DepokClock />
          </div>
        )}

        {/* Desktop Nav */}
        <nav className="hidden shrink-0 items-center gap-0.5 md:flex lg:gap-1" aria-label="Primary">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={label}
                href={href}
                className={[
                  "relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 lg:px-4",
                  isActive
                    ? "text-[var(--fg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]",
                ].join(" ")}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] shadow-sm"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </a>
            );
          })}

          <div className="mx-2 h-4 w-px bg-[var(--border-strong)]" />

          {/* Theme toggle */}
          {mounted && (
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle theme"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/60 text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {resolvedTheme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={15} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, scale: 0.6, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -90, scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={15} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          )}

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-resume"
            className="ml-1.5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-2 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-[#c81e2c] hover:shadow-[0_6px_24px_rgba(230,57,70,0.4)]"
          >
            CV
            <ArrowUpRight size={13} />
          </a>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          {mounted && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/70 text-[var(--fg-muted)]"
            >
              {resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          )}
          <motion.button
            id="nav-toggle"
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle navigation"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/70 text-[var(--fg)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X size={16} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu size={16} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_EXPO }}
            className="pointer-events-auto absolute inset-x-4 top-[calc(100%+0.5rem)] max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:inset-x-6 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <span>{label}</span>
                  <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                    0{i + 1}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.25 }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-4 py-3.5 text-sm font-semibold text-white"
              >
                Download CV
                <ArrowUpRight size={15} />
              </motion.a>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] px-2 pt-3 text-[var(--fg-subtle)]">
              <DepokClock />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-500">
                ● Open to work
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
