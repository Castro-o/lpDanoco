"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], input, select, textarea, [data-hover]";

export default function ScopeCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);
  const [pressed, setPressed] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      const target = e.target as HTMLElement;
      setHovering(!!target?.closest(INTERACTIVE));
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    const animate = () => {
      if (cursor) {
        cursor.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const c = "#FF6A00";
  const t = "all 0.15s ease";

  // States
  const isClick = pressed;
  const isHover = hovering && !pressed;

  const outerR = isHover ? 18 : 16;
  const outerStroke = isClick ? 2 : isHover ? 2.5 : 1;
  const outerFill = isClick ? c : "none";
  const outerFillOp = isClick ? 0.15 : 0;
  const outerOp = isHover ? 1 : 0.5;

  const innerR = isHover ? 4 : 6;
  const innerStroke = isClick ? 1.5 : isHover ? 2 : 1;
  const innerFill = isClick ? c : "none";
  const innerFillOp = isClick ? 0.4 : 0;

  const dotR = isClick ? 2.5 : isHover ? 2 : 1.5;

  const lineW = isClick ? 1.5 : isHover ? 2 : 1;
  const lineOp = isClick ? 1 : isHover ? 1 : 0.7;

  // Hover: crosshair lines shorten (gap widens), outer expands
  const gapInner = isHover ? 14 : 12;
  const gapOuter = isHover ? 36 : 38;

  const tickW = isClick ? 1 : isHover ? 0.9 : 0.7;
  const tickOp = isClick ? 0.8 : isHover ? 0.6 : 0.3;

  const scale = isClick ? 0.85 : isHover ? 1.15 : 1;

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{ transform: "translate(-100px, -100px)" }}
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        style={{
          marginLeft: "-20px",
          marginTop: "-20px",
          transition: "transform 0.15s ease",
          transform: `scale(${scale})`,
        }}
      >
        {/* Outer ring — hover pulse */}
        {isHover && (
          <circle
            cx="20" cy="20" r="18"
            stroke={c}
            strokeWidth="0.5"
            opacity="0.25"
            strokeDasharray="3 3"
            style={{ transition: t }}
          />
        )}

        {/* Outer circle */}
        <circle
          cx="20" cy="20" r={outerR}
          stroke={c}
          strokeWidth={outerStroke}
          fill={outerFill}
          fillOpacity={outerFillOp}
          opacity={outerOp}
          style={{ transition: t }}
        />

        {/* Inner circle */}
        <circle
          cx="20" cy="20" r={innerR}
          stroke={c}
          strokeWidth={innerStroke}
          fill={innerFill}
          fillOpacity={innerFillOp}
          opacity={0.8}
          style={{ transition: t }}
        />

        {/* Center dot */}
        <circle
          cx="20" cy="20" r={dotR}
          fill={c}
          style={{ transition: t }}
        />

        {/* Crosshair lines — top */}
        <line x1="20" y1="2" x2="20" y2={20 - gapInner} stroke={c} strokeWidth={lineW} opacity={lineOp} style={{ transition: t }} />
        {/* Bottom */}
        <line x1="20" y1={20 + gapInner} x2="20" y2={gapOuter} stroke={c} strokeWidth={lineW} opacity={lineOp} style={{ transition: t }} />
        {/* Left */}
        <line x1="2" y1="20" x2={20 - gapInner} y2="20" stroke={c} strokeWidth={lineW} opacity={lineOp} style={{ transition: t }} />
        {/* Right */}
        <line x1={20 + gapInner} y1="20" x2={gapOuter} y2="20" stroke={c} strokeWidth={lineW} opacity={lineOp} style={{ transition: t }} />

        {/* Corner ticks */}
        <line x1="6" y1="6" x2="9" y2="9" stroke={c} strokeWidth={tickW} opacity={tickOp} style={{ transition: t }} />
        <line x1="34" y1="6" x2="31" y2="9" stroke={c} strokeWidth={tickW} opacity={tickOp} style={{ transition: t }} />
        <line x1="6" y1="34" x2="9" y2="31" stroke={c} strokeWidth={tickW} opacity={tickOp} style={{ transition: t }} />
        <line x1="34" y1="34" x2="31" y2="31" stroke={c} strokeWidth={tickW} opacity={tickOp} style={{ transition: t }} />
      </svg>
    </div>
  );
}
