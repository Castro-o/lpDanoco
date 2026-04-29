"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrambleText from "./ScrambleText";

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative px-6 py-32 md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-16 lg:flex-row lg:items-center lg:justify-between"
        >
          {/* Left — text content */}
          <div className="flex flex-col gap-6 lg:max-w-xl">
            <h2
              className="text-[clamp(2.5rem,5vw,5rem)] font-bold uppercase leading-[0.9] tracking-tight text-[var(--color-text)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <ScrambleText text="SUA PRÓXIMA RANK COMEÇA AQUI" speed={25} />
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
              Não existe atalho — mas existe o caminho certo. E o Danoco te mostra
              exatamente qual é.
            </p>

            <ul className="flex flex-col gap-2">
              {[
                "8 mapas do pool competitivo",
                "Módulo de Mira",
                "Módulo de Movimentação",
                "Acesso vitalício",
                "7 dias de garantia",
              ].map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-sm text-[var(--color-text-muted)]"
                >
                  <span className="text-[var(--color-accent)]">+</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — price + CTA */}
          <div className="flex flex-col gap-6">
            {/* Guarantee badge */}
            <div className="flex w-fit items-center gap-2 border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5 px-4 py-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span
                className="text-[9px] uppercase tracking-wider text-[var(--color-accent)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                7 DIAS DE GARANTIA
              </span>
            </div>

            {/* Price */}
            <div className="flex flex-col gap-1">
              <span className="text-sm text-[var(--color-text-muted)] line-through">
                R$ 650,00
              </span>
              <span
                className="text-7xl font-bold text-[var(--color-accent)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                R$ 300
              </span>
              <span className="text-xs text-[var(--color-text-muted)]">
                ou 12x de R$ 29,50
              </span>
            </div>

            {/* CTA */}
            <a
              href="#"
              className="group relative overflow-hidden bg-[var(--color-accent)] px-10 py-5 text-center text-sm font-bold uppercase tracking-wider text-[var(--color-bg)] transition-all hover:brightness-90"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span className="relative z-10">
                <ScrambleText text="GARANTIR MINHA VAGA AGORA" speed={20} />
              </span>
              <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform group-hover:translate-x-full" />
            </a>

            <span className="flex items-center gap-2 text-[9px] text-[var(--color-text-muted)]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              PAGAMENTO SEGURO &middot; HOTMART &middot; ACESSO IMEDIATO
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
