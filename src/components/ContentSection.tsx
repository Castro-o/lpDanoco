"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import ScrambleText from "./ScrambleText";

const MASKS = [
  "/images/framesRecorte/Frame%2099.png",
  "/images/framesRecorte/Frame%20100.png",
  "/images/framesRecorte/Frame%20101.png",
];

interface ContentItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const CONTENT_ITEMS: ContentItem[] = [
  {
    id: "01",
    title: "MAPAS",
    subtitle: "POOL COMPETITIVO",
    description:
      "Domine todos os mapas do pool competitivo. Posicionamento, rotação, utilitárias e leitura de jogo para cada cenário.",
    image: "/images/thumb%201.jpg",
  },
  {
    id: "02",
    title: "MIRA",
    subtitle: "CONTROLE & PRECISÃO",
    description:
      "Aprenda o controle de mira que separa amadores de profissionais. Técnicas reais de aim aplicadas em situações de jogo.",
    image: "/images/thumb%202.webp",
  },
  {
    id: "03",
    title: "MOVIMENTAÇÃO",
    subtitle: "PEEKS & POSICIONAMENTO",
    description:
      "Movimentação inteligente que te mantém vivo. Peeks, jiggle, shoulder peek e posicionamento avançado.",
    image: "/images/thumb%203.webp",
  },
  {
    id: "04",
    title: "BE A PRO",
    subtitle: "CURSO COMPLETO",
    description:
      "Mapas, mira, movimentação — tudo junto no pacote definitivo. O mesmo método que formou um profissional, agora na sua mão. Pare de jogar no achismo e evolua com direção.",
    image: "/images/thumb%204.webp",
  },
];

function ContentCard({
  item,
  index,
}: {
  item: ContentItem;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const mask = MASKS[index % MASKS.length];

  return (
    <div
      ref={ref}
      className="flex h-full w-screen shrink-0 flex-col gap-0 px-6 md:px-10 lg:flex-row lg:gap-8 lg:px-16"
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-[40vh] w-full items-center justify-center lg:h-[70%] lg:w-[45%] lg:self-center"
        style={{
          WebkitMaskImage: `url(${mask})`,
          maskImage: `url(${mask})`,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        <div
          className="absolute inset-0 bg-[size:100%_100%] bg-no-repeat bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url("${item.image}")` }}
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          <span
            className="text-[18vw] font-bold text-white opacity-[0.07] lg:text-[8vw]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.id}
          </span>
        </div>
      </motion.div>

      {/* Text */}
      <div className="flex w-full flex-col justify-center py-6 lg:w-1/2 lg:py-0 lg:px-8 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-5"
        >
          <div className="flex items-center gap-4">
            <span
              className="text-[10px] tracking-widest text-[var(--color-accent)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              [{item.id}]
            </span>
            <span className="h-px flex-1 bg-[var(--color-border)]" />
          </div>

          <span
            className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-text-muted)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <ScrambleText text={item.subtitle} speed={25} />
          </span>

          <h2
            className="text-[clamp(3rem,6vw,8rem)] font-bold uppercase leading-[0.9] tracking-tight text-[var(--color-text)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <ScrambleText text={item.title} speed={30} />
          </h2>

          <p className="max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
            {item.description}
          </p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-px w-20 origin-left bg-[var(--color-accent)]"
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function ContentSections() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const count = CONTENT_ITEMS.length;

  // Snap: each card locks to a step — no in-between values
  const steps = count;
  const x = useTransform(scrollYProgress, (v) => {
    const snapped = Math.round(v * (steps - 1));
    return `${-snapped * 100}vw`;
  });

  return (
    <section
      id="modulos"
      ref={containerRef}
      className="relative"
      style={{ height: `${count * 100}vh` }}
    >
      {/* Sticky wrapper */}
      <div className="sticky top-0 flex h-screen items-stretch overflow-hidden">
        {/* Horizontal track */}
        <motion.div
          className="flex h-full items-stretch transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{ x }}
        >
          {CONTENT_ITEMS.map((item, i) => (
            <ContentCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
