import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeBand from "@/components/MarqueeBand";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import { CursorGlow, ScrollProgress } from "@/components/MotionPrimitives";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Persistent Ambient Layers */}
      <div
        aria-hidden
        className="ambient-canvas pointer-events-none fixed inset-0 -z-30"
      />
      <div
        aria-hidden
        className="dot-grid pointer-events-none fixed inset-0 -z-20"
      />
      <div
        aria-hidden
        className="noise-overlay pointer-events-none fixed inset-0 -z-10"
      />

      {/* Interactive Motion Chrome */}
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <MarqueeBand />
        <Projects />
        <About />
        <Certificates />
        <Contact />
      </main>
    </div>
  );
}
