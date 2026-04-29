"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import ScrambleText from "./ScrambleText";

const FAQ_ITEMS = [
  {
    question: "Serve para quem está começando do zero?",
    answer:
      "Sim. Os cursos foram pensados para jogadores casuais que querem evoluir de verdade, começando pelos fundamentos e avançando progressivamente.",
  },
  {
    question: "Os cursos são de CS2 ou CS:GO?",
    answer:
      "Todos os cursos ativos são exclusivamente de CS2. Nada de conteúdo desatualizado.",
  },
  {
    question: "Por quanto tempo tenho acesso?",
    answer:
      "O acesso é vitalício. Você assiste no seu ritmo e pode voltar sempre que quiser.",
  },
  {
    question: "Posso assistir pelo celular?",
    answer:
      "Sim. A plataforma Hotmart funciona em qualquer dispositivo — celular, tablet ou computador.",
  },
  {
    question: "E se eu não gostar?",
    answer:
      "Você tem 7 dias de garantia incondicional. Se não ficar satisfeito, reembolso total, sem nenhuma pergunta.",
  },
  {
    question: "Qual a diferença do curso completo para os individuais?",
    answer:
      "Os cursos de mapa focam em um mapa específico (R$ 49,90 cada). O Curso Completo inclui todos os mapas + Mira + Movimentação por R$ 300,00 — uma economia de mais de R$ 350,00.",
  },
];

function FAQItem({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: (typeof FAQ_ITEMS)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="border-b border-[var(--color-border)]"
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-6 text-left"
      >
        <div className="flex items-center gap-4">
          <span
            className="text-[10px] text-[var(--color-accent)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            [{String(index + 1).padStart(2, "0")}]
          </span>
          <span
            className="text-sm uppercase tracking-wider text-[var(--color-text)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <ScrambleText text={item.question} speed={15} />
          </span>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex h-6 w-6 shrink-0 items-center justify-center text-[var(--color-accent)]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 pl-12 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" ref={ref} className="relative px-6 py-32 md:px-10 lg:px-16">
      <div className="mx-auto max-w-[1400px]">
        {/* [FAQ] label */}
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
            [FAQ]
          </span>
        </motion.div>

        {/* Big title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 w-full text-center font-bold uppercase leading-[0.85] tracking-tight text-[var(--color-text)]"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(5rem, 18vw, 22rem)",
          }}
        >
          <ScrambleText text="DÚVIDAS" speed={30} />
        </motion.h2>

        {/* FAQ items */}
        {isInView && (
          <div className="border-t border-[var(--color-border)]">
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem
                key={i}
                item={item}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
