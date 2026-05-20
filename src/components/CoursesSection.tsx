"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ScrambleText from "./ScrambleText";

interface Tier {
  id: string;
  label: string;
  title: string;
  price: string;
  originalPrice?: string;
  installments?: string;
  features: string[];
  highlight?: boolean;
  image: string;
  href: string;
}

const TIERS: Tier[] = [
  {
    id: "01",
    label: "INICIANTE",
    title: "CURSO DE MAPA",
    price: "R$ 259,90",
    features: [
      "8 mapas completos",
      "Posicionamento completo",
      "Utilitárias do mapa",
      "Acesso vitalício",
      "Acesso imediato",
    ],
    image: "/images/Curso de mapas.png",
    href: "https://pay.hotmart.com/V105894806E",
  },
  {
    id: "02",
    label: "INTERMEDIÁRIO",
    title: "MIRA + MOVIMENTO",
    price: "R$ 99,90",
    features: [
      "Módulo de Mira completo",
      "Módulo de Movimentação",
      "Técnicas de peek avançadas",
      "Controle de spray",
      "Acesso vitalício",
    ],
    image: "/images/Curso De mira.png",
    href: "https://pay.hotmart.com/S105895440C",
  },
  {
    id: "03",
    label: "PRO",
    title: "CURSO COMPLETO",
    price: "R$ 300",
    originalPrice: "R$ 650,00",
    installments: "12x de R$ 29,50",
    features: [
      "Todos os 8 mapas competitivos",
      "Módulo completo de Mira",
      "Módulo completo de Movimentação",
      "Todas as atualizações futuras",
      "Acesso vitalício + imediato",
    ],
    highlight: true,
    image: "/images/cursocompleto (1).png",
    href: "https://pay.hotmart.com/A90837973V",
  },
];

function TierCard({ tier, index }: { tier: Tier; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 * index, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative flex flex-col overflow-hidden border transition-all duration-500 ${
        tier.highlight
          ? "border-[var(--color-accent)]/50 shadow-[0_0_40px_rgba(200,255,0,0.08)]"
          : "border-[var(--color-border)]"
      } ${hovered ? "border-[var(--color-accent)]/60" : ""}`}
    >
      {/* ── Top number label ───────────────────────────────── */}
      <div className="relative z-10 flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-3">
        <span
          className="text-[9px] uppercase tracking-[0.3em] text-[var(--color-text-muted)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          NO.{tier.id}
        </span>
        {tier.highlight && (
          <span
            className="bg-[var(--color-accent)] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[var(--color-bg)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            MAIS POPULAR
          </span>
        )}
      </div>

      {/* ── Image area ─────────────────────────────────────── */}
      <div className="relative w-full aspect-square overflow-hidden bg-[var(--color-surface)]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url("${tier.image}")` }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/40 to-transparent" />

        {/* Centered label overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-4xl font-bold uppercase tracking-tight text-white opacity-[0.12] sm:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {tier.label}
          </span>
        </div>
      </div>

      {/* ── Bottom info ────────────────────────────────────── */}
      <div className="relative z-10 flex flex-1 flex-col gap-5 bg-[var(--color-bg)] px-5 pb-6 pt-5">
        {/* Title row */}
        <div className="flex flex-col gap-1">
          <span
            className={`text-[9px] uppercase tracking-[0.3em] ${
              tier.highlight ? "text-[var(--color-accent)]" : "text-[var(--color-text-muted)]"
            }`}
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <ScrambleText text={tier.label} speed={25} />
          </span>
          <h3
            className="text-2xl font-bold uppercase tracking-tight text-[var(--color-text)] sm:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <ScrambleText text={tier.title} speed={30} />
          </h3>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[var(--color-border)]" />

        {/* Features */}
        <ul className="flex flex-1 flex-col gap-2">
          {tier.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-text-muted)]"
            >
              <span className={`mt-0.5 text-[10px] ${tier.highlight ? "text-[var(--color-accent)]" : "text-[var(--color-text-muted)]"}`}>
                +
              </span>
              {f}
            </li>
          ))}
        </ul>

        {/* Divider */}
        <div className="h-px w-full bg-[var(--color-border)]" />

        {/* Price */}
        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col">
            {tier.originalPrice && (
              <span className="text-[10px] text-[var(--color-text-muted)] line-through">
                {tier.originalPrice}
              </span>
            )}
            <span
              className={`text-3xl font-bold tracking-tight sm:text-4xl ${
                tier.highlight ? "text-[var(--color-accent)]" : "text-[var(--color-text)]"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {tier.price}
            </span>
            {tier.installments && (
              <span className="text-[10px] text-[var(--color-text-muted)]">
                ou {tier.installments}
              </span>
            )}
          </div>
        </div>

        {/* CTA */}
        <a
          href={tier.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group/btn relative flex items-center justify-center overflow-hidden py-3.5 text-[10px] font-bold uppercase tracking-wider transition-all ${
            tier.highlight
              ? "bg-[var(--color-accent)] text-[var(--color-bg)] hover:brightness-90"
              : "border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)]"
          }`}
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="relative z-10">
            <ScrambleText text={tier.highlight ? "QUERO O COMPLETO" : "VER CURSO"} speed={20} />
          </span>
          {tier.highlight && (
            <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform group-hover/btn:translate-x-full" />
          )}
        </a>

        {/* Micro-copy */}
        <span className="flex items-center justify-center gap-1.5 text-[8px] text-[var(--color-text-muted)]">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          PAGAMENTO SEGURO &middot; 7 DIAS DE GARANTIA
        </span>
      </div>

      {/* ── Hover glow (highlight card only) ───────────────── */}
      {tier.highlight && (
        <div className="pointer-events-none absolute -inset-px rounded-sm opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[var(--color-accent)]/10 blur-3xl" />
        </div>
      )}
    </motion.div>
  );
}

export default function CoursesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="cursos" ref={ref} className="relative overflow-hidden py-32">
      {/* Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="mb-6 text-center"
      >
        <span
          className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-accent)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          [ESCOLHA COMO EVOLUIR]
        </span>
      </motion.div>

      {/* Big title */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-16 max-w-[1400px] px-6 text-center font-bold uppercase leading-[0.85] tracking-tight text-[var(--color-text)] md:px-10 lg:px-16"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(5rem, 15.5vw, 18rem)",
        }}
      >
        <ScrambleText text="CURSOS" speed={30} />
      </motion.h2>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">

        {/* Tier cards */}
        {isInView && (
          <div className="grid gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
            {TIERS.map((tier, i) => (
              <TierCard key={tier.id} tier={tier} index={i} />
            ))}
          </div>
        )}

        {/* Economy tip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 border border-dashed border-[var(--color-accent)]/20 bg-[var(--color-accent)]/5 px-6 py-4 text-center text-xs text-[var(--color-text-muted)]"
        >
          <span className="text-[var(--color-accent)]">DICA:</span> No Curso
          Completo você leva tudo por R$ 300,00 — mais de R$ 350,00 de economia.
        </motion.div>
      </div>
    </section>
  );
}
