"use client";

import { useEffect, useState, useRef, useCallback } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*<>{}[]";

interface AutoScrambleTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  speed?: number;
  delay?: number;
}

export default function AutoScrambleText({
  text,
  className = "",
  style,
  speed = 40,
  delay = 300,
}: AutoScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasRun = useRef(false);

  const runScramble = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    let iteration = 0;
    const length = text.length;

    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      iteration += 0.5;
    }, speed);
  }, [text, speed]);

  // Auto-run on mount: immediately scramble, then decode after delay
  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    // Immediately show scrambled text
    setDisplay(
      text.replace(/[^ ]/g, () => CHARS[Math.floor(Math.random() * CHARS.length)])
    );

    const timeout = setTimeout(runScramble, delay);
    return () => {
      clearTimeout(timeout);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [runScramble, delay, text]);

  return (
    <span className={className} style={style}>
      {display}
    </span>
  );
}
