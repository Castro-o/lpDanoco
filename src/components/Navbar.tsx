"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrambleText from "./ScrambleText";
import AutoScrambleText from "./AutoScrambleText";

const NAV_LINKS = [
  { label: "SOBRE", href: "#sobre" },
  { label: "MODULOS", href: "#modulos" },
  { label: "CURSOS", href: "#cursos" },
  { label: "DEPOIMENTOS", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between px-6 md:px-10 lg:px-16">
      {/* Logo — left */}
      <a
        href="#"
        className="relative z-10 text-2xl uppercase text-[var(--color-text)]"
        style={{ fontFamily: "'AOT Lost Contact', var(--font-display)", letterSpacing: "0.02em" }}
      >
        <AutoScrambleText text="DANOCO" speed={35} delay={200} />
      </a>

      {/* Center pill — glass */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-16 items-center justify-center">
        <div
          className="pointer-events-auto hidden items-center gap-0.5 rounded-full px-1.5 py-1 md:flex"
          style={{
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-5 py-2 text-[9px] uppercase tracking-[0.15em] text-[var(--color-text)]/70 transition-colors hover:bg-white/[0.07] hover:text-[var(--color-text)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <ScrambleText text={link.label} speed={20} />
            </a>
          ))}
        </div>
      </div>

      {/* CTA — right */}
      <a
        href="#cursos"
        className="relative z-10 hidden items-center gap-2.5 rounded-sm bg-[var(--color-accent)] px-5 py-2.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[var(--color-bg)] transition-all hover:bg-[#8a9a8a] md:flex"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <ScrambleText text="QUERO EVOLUIR" speed={20} />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>

      {/* Mobile burger — right */}
      <button
        className="relative z-10 flex flex-col gap-1.5 md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Menu"
      >
        <span className={`h-[2px] w-6 bg-[var(--color-text)] transition-transform ${mobileOpen ? "translate-y-[5px] rotate-45" : ""}`} />
        <span className={`h-[2px] w-6 bg-[var(--color-text)] transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
        <span className={`h-[2px] w-6 bg-[var(--color-text)] transition-transform ${mobileOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute inset-x-0 top-16 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 p-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-xs uppercase tracking-wider text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#cursos"
                onClick={() => setMobileOpen(false)}
                className="mt-4 rounded-sm bg-[var(--color-accent)] px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-[var(--color-bg)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                QUERO EVOLUIR
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
