"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrambleText from "./ScrambleText";
import AutoScrambleText from "./AutoScrambleText";
import GlitchBackground from "./GlitchBackground";

const CREDENTIALS = [
  "EX-MIBR",
  "FLAMENGO ESPORTS",
  "KEYD STARS",
  "+80 TORNEIOS",
];

const STATS = [
  { value: "+80", label: "TORNEIOS" },
  { value: "5+", label: "ANOS PRO" },
  { value: "TOP 8", label: "MUNDIAL" },
  { value: "35K+", label: "COMUNIDADE" },
];

// Stagger config — soft fade only
const stagger = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8, delay, ease: "easeOut" as const },
});

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.6, 0.35]);
  const titleY = useTransform(scrollYProgress, [0, 0.5, 1], [0, -60, -120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  const contentOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [1, 0.5, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);

  const statsOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 0.5, 0]);

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        {/* Background */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: bgY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0, ease: "easeOut" }}
        >
          <div className="h-full w-full bg-gradient-to-b from-[var(--color-bg)] via-[#0a0a10] to-[var(--color-bg)]" />
          <GlitchBackground />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg)] via-[var(--color-bg)]/60 to-[var(--color-bg)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-[var(--color-bg)]/80" />
        </motion.div>

        {/* Top content */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
          {/* Credential badges */}
          <motion.div
            {...stagger(0)}
            style={{ opacity: contentOpacity, y: contentY }}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {CREDENTIALS.map((cred, i) => (
              <span key={cred} className="flex items-center gap-2">
                <span
                  className="border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5 px-3 py-1 text-[9px] uppercase tracking-widest text-[var(--color-accent)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <ScrambleText text={cred} speed={25} />
                </span>
                {i < CREDENTIALS.length - 1 && (
                  <span className="text-[var(--color-border)]">/</span>
                )}
              </span>
            ))}
          </motion.div>

          {/* Subtitle */}
          <motion.p
            {...stagger(0.1)}
            style={{ opacity: contentOpacity, y: contentY }}
            className="max-w-lg text-sm leading-relaxed text-[var(--color-text-muted)]"
          >
            Aprenda CS2 com quem jogou no nível mais alto do Brasil.
            <br />
            Direto ao ponto, sem enrolação.
          </motion.p>

          {/* Stats bar */}
          <motion.div
            {...stagger(0.2)}
            style={{ opacity: statsOpacity }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-10"
          >
            {STATS.map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-6 md:gap-10">
                <div className="flex flex-col items-center">
                  <span
                    className="text-2xl font-bold text-[var(--color-text)] md:text-3xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-[8px] uppercase tracking-widest text-[var(--color-text-muted)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {stat.label}
                  </span>
                </div>
                {i < STATS.length - 1 && (
                  <span className="hidden h-8 w-px bg-[var(--color-border)] md:block" />
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          {...stagger(0.3)}
          style={{ opacity: contentOpacity }}
          className="relative z-20 flex justify-center py-8"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
            className="flex flex-col items-center gap-2"
          >
            <span
              className="text-[8px] uppercase tracking-[0.3em] text-[var(--color-text-muted)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              SCROLL
            </span>
            <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="text-[var(--color-text-muted)]">
              <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5" />
              <motion.circle
                cx="8"
                cy="8"
                r="2"
                fill="currentColor"
                animate={{ cy: [6, 14, 6] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Big title at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          style={{
            scale: titleScale,
            y: titleY,
            opacity: titleOpacity,
          }}
          className="relative z-10 w-full origin-bottom px-4"
        >
          <h1
            className="whitespace-nowrap text-center font-bold uppercase leading-[0.8] tracking-tight text-[var(--color-text)]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(5rem, 18vw, 22rem)",
            }}
          >
            <AutoScrambleText text="NOOB AO PRO" speed={35} delay={800} />
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
