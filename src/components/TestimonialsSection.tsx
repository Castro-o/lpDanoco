"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import ScrambleText from "./ScrambleText";

const TESTIMONIALS = [
  {
    text: "O módulo de Mirage mudou completamente como eu entendo o mapa. Em 3 semanas subi de Gold 2 pra MG1.",
    author: "@gamer_rafael",
  },
  {
    text: "Sempre achei que era problema de aim. Depois do curso de Movimentação vi que eu só me posicionava errado a vida toda.",
    author: "@lucas_fps",
  },
  {
    text: "É completamente diferente aprender com alguém que jogou profissionalmente. Ele explica o raciocínio por trás de cada jogada.",
    author: "@pedro_cs2br",
  },
  {
    text: "Comprei o curso de Nuke porque sempre odiava jogar lá. Agora é um dos mapas que mais gosto.",
    author: "@vinicius_tatico",
  },
  {
    text: "Comprei o completo e foi uma das melhores decisões. A parte de economia sozinha já valeu o investimento.",
    author: "@cs_br_player",
  },
  {
    text: "A didática é absurda. Ele mostra exatamente o que fazer em cada situação, sem enrolação nenhuma.",
    author: "@brcs_main",
  },
];

const CARDS_PER_PAGE = 3;
const totalPages = Math.ceil(TESTIMONIALS.length / CARDS_PER_PAGE);

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [page, setPage] = useState(0);

  const currentCards = TESTIMONIALS.slice(
    page * CARDS_PER_PAGE,
    page * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  return (
    <section id="depoimentos" ref={ref} className="relative overflow-hidden py-32">
      {/* Label — outside container, centered */}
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
          [O QUE OS ALUNOS ESTÃO FALANDO]
        </span>
      </motion.div>

      {/* Big title — full width, centered, can overflow equally */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-16 max-w-[1400px] px-6 text-center font-bold uppercase leading-[0.85] tracking-tight text-[var(--color-text)] md:px-10 lg:px-16"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(4rem, 15.5vw, 18rem)",
        }}
      >
        <ScrambleText text="DEPOIMENTOS" speed={30} />
      </motion.h2>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">

        {/* Cards — 3 per page */}
        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-4 md:grid-cols-3"
            >
              {currentCards.map((testimonial) => (
                <div
                  key={testimonial.author}
                  className="group flex flex-col gap-4 border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all hover:border-[var(--color-accent)]/20"
                >
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <svg
                        key={j}
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="var(--color-accent)"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
                    <div className="flex h-8 w-8 items-center justify-center bg-[var(--color-border)] text-[10px] font-bold text-[var(--color-text)]">
                      {testimonial.author[1]?.toUpperCase()}
                    </div>
                    <span
                      className="text-[10px] uppercase tracking-wider text-[var(--color-text)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {testimonial.author}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Step indicators */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="flex h-10 w-10 items-center justify-center border border-[var(--color-border)] text-[var(--color-text-muted)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:opacity-30 disabled:hover:border-[var(--color-border)] disabled:hover:text-[var(--color-text-muted)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M5 12l7-7M5 12l7 7" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`h-2 transition-all ${
                  i === page
                    ? "w-6 bg-[var(--color-accent)]"
                    : "w-2 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="flex h-10 w-10 items-center justify-center border border-[var(--color-border)] text-[var(--color-text-muted)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:opacity-30 disabled:hover:border-[var(--color-border)] disabled:hover:text-[var(--color-text-muted)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M19 12l-7-7M19 12l-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
