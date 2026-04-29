"use client";

import ScrambleText from "./ScrambleText";

const FOOTER_COLUMNS = [
  {
    title: "DANOCO:",
    links: [
      { label: "SOBRE", href: "#sobre" },
      { label: "MÓDULOS", href: "#modulos" },
      { label: "CURSOS", href: "#cursos" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "CURSOS:",
    columns: [
      [
        { label: "CURSO COMPLETO", href: "#" },
        { label: "ANCIENT", href: "#" },
        { label: "ANUBIS", href: "#" },
        { label: "DUST2", href: "#" },
        { label: "INFERNO", href: "#" },
        { label: "MIRAGE", href: "#" },
      ],
      [
        { label: "NUKE", href: "#" },
        { label: "OVERPASS", href: "#" },
        { label: "VERTIGO", href: "#" },
        { label: "MIRA", href: "#" },
        { label: "MOVIMENTAÇÃO", href: "#" },
      ],
    ],
  },
  {
    title: "SOCIAL:",
    links: [
      { label: "INSTAGRAM", href: "#" },
      { label: "TWITCH", href: "#" },
      { label: "YOUTUBE", href: "#" },
      { label: "X / TWITTER", href: "#" },
    ],
  },
  {
    title: "CONTATO:",
    links: [
      { label: "contato@danoco.gg", href: "mailto:contato@danoco.gg" },
    ],
    extra: (
      <div className="mt-4 flex flex-col gap-2">
        <a
          href="#cursos"
          className="flex items-center justify-between border border-[#2a2f2a] bg-transparent px-4 py-2 text-[10px] uppercase tracking-wider text-[#1a1f1a] transition-colors hover:bg-[#1a1f1a] hover:text-[#8a9a8a]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span>QUERO EVOLUIR</span>
          <span>→</span>
        </a>
      </div>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-20">
      {/* ── DANOCO text behind everything ──────────────────── */}
      <div className="absolute inset-x-0 bottom-0 overflow-hidden pointer-events-none">
        <div
          className="select-none whitespace-nowrap text-center font-bold uppercase leading-[0.75] tracking-[0.02em]"
          style={{
            fontFamily: "'AOT Lost Contact', var(--font-display)",
            fontSize: "clamp(8rem, 22vw, 22rem)",
            color: "var(--color-text)",
            opacity: 0.04,
          }}
        >
          DANOCO
        </div>
      </div>

      {/* ── HUD Panel ──────────────────────────────────────── */}
      <div className="relative z-10 mx-6 md:mx-10 lg:mx-16">
        <div
          className="overflow-hidden rounded-t-2xl border border-b-0 border-[#3a4a3a]/40"
          style={{ backgroundColor: "#8a9a8a" }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((col, colIndex) => (
              <div
                key={col.title}
                className={`flex flex-col gap-4 p-6 md:p-8 ${
                  colIndex < FOOTER_COLUMNS.length - 1
                    ? "border-b sm:border-b-0 sm:border-r border-[#3a4a3a]/30"
                    : ""
                } ${colIndex >= 2 && colIndex < 3 ? "lg:border-r" : ""}`}
              >
                <h4
                  className="border-b border-[#2a3a2a]/40 pb-2 text-[10px] uppercase tracking-widest text-[#1a1f1a]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {col.title}
                </h4>

                {"links" in col && col.links && (
                  <ul className="flex flex-col gap-1.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-[10px] uppercase tracking-wider text-[#1a1f1a]/80 transition-colors hover:text-[#1a1f1a]"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          <ScrambleText text={link.label} speed={20} />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {"columns" in col && col.columns && (
                  <div className="flex gap-8">
                    {col.columns.map((group, gi) => (
                      <ul key={gi} className="flex flex-col gap-1.5">
                        {group.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              className="text-[10px] uppercase tracking-wider text-[#1a1f1a]/80 transition-colors hover:text-[#1a1f1a]"
                              style={{ fontFamily: "var(--font-mono)" }}
                            >
                              <ScrambleText text={link.label} speed={20} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                )}

                {"extra" in col && col.extra}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ─────────────────────────────────────── */}
      <div className="relative z-10 px-6 py-6 md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between">
          <a
            href="https://crow7.art"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[8px] uppercase tracking-widest text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            FORGED BY CROW7
          </a>

          <span
            className="text-[8px] uppercase tracking-widest text-[var(--color-text-muted)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            &copy;2026 DANOCO
          </span>
        </div>
      </div>
    </footer>
  );
}
