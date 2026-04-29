"use client";

import { useEffect, useRef, useState } from "react";

export default function GlitchBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      setMouse({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };

    const onEnter = () => setIsHovering(true);
    const onLeave = () => setIsHovering(false);

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseenter", onEnter);
    container.addEventListener("mouseleave", onLeave);

    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Glitch slice positions based on mouse
  const cx = mouse.x * 100;
  const cy = mouse.y * 100;

  return (
    <div ref={containerRef} className="absolute inset-0">
      {/* Base image */}
      <div className="absolute inset-0 bg-[url('/images/fund21.png')] bg-cover bg-[center_top] opacity-60" />

      {/* Glitch layers — only show on hover */}
      {isHovering && (
        <>
          {/* Red channel shift */}
          <div
            className="pointer-events-none absolute inset-0 bg-[url('/images/fund21.png')] bg-cover bg-[center_top] mix-blend-screen"
            style={{
              opacity: 0.15,
              clipPath: `polygon(
                0% ${cy - 8}%,
                100% ${cy - 10}%,
                100% ${cy - 4}%,
                0% ${cy - 2}%
              )`,
              transform: `translateX(${(mouse.x - 0.5) * 15}px)`,
              filter: "saturate(3) hue-rotate(-30deg)",
              transition: "clip-path 0.05s, transform 0.05s",
            }}
          />

          {/* Cyan channel shift */}
          <div
            className="pointer-events-none absolute inset-0 bg-[url('/images/fund21.png')] bg-cover bg-[center_top] mix-blend-screen"
            style={{
              opacity: 0.12,
              clipPath: `polygon(
                0% ${cy + 2}%,
                100% ${cy + 4}%,
                100% ${cy + 10}%,
                0% ${cy + 8}%
              )`,
              transform: `translateX(${(mouse.x - 0.5) * -12}px)`,
              filter: "saturate(3) hue-rotate(160deg)",
              transition: "clip-path 0.05s, transform 0.05s",
            }}
          />

          {/* Horizontal scan lines near cursor */}
          {[-20, -12, -5, 5, 12, 20].map((offset, i) => {
            const sliceY = cy + offset;
            if (sliceY < 0 || sliceY > 100) return null;
            const dir = i % 2 === 0 ? 1 : -1;
            const intensity = 1 - Math.abs(offset) / 25;
            return (
              <div
                key={i}
                className="pointer-events-none absolute inset-0 bg-[url('/images/fund21.png')] bg-cover bg-[center_top]"
                style={{
                  opacity: 0.25 * intensity,
                  clipPath: `polygon(
                    0% ${sliceY - 0.3}%,
                    100% ${sliceY - 0.3}%,
                    100% ${sliceY + 0.3}%,
                    0% ${sliceY + 0.3}%
                  )`,
                  transform: `translateX(${dir * (mouse.x - 0.5) * 8 * intensity}px)`,
                  transition: "clip-path 0.03s, transform 0.03s",
                }}
              />
            );
          })}

          {/* Bright glitch flash near cursor */}
          <div
            className="pointer-events-none absolute rounded-full mix-blend-overlay"
            style={{
              width: "200px",
              height: "4px",
              left: `${cx}%`,
              top: `${cy}%`,
              transform: "translate(-50%, -50%)",
              background: "linear-gradient(90deg, transparent, rgba(255,106,0,0.3), transparent)",
              opacity: 0.6,
              transition: "left 0.05s, top 0.05s",
            }}
          />
        </>
      )}
    </div>
  );
}
