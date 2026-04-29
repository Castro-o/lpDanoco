"use client";

import { useState, useCallback, useRef } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:',.<>?/~`";

export function useTextScramble(originalText: string, speed = 30) {
  const [display, setDisplay] = useState(originalText);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const scramble = useCallback(() => {
    if (intervalRef.current) return;

    let iteration = 0;
    const length = originalText.length;

    intervalRef.current = setInterval(() => {
      setDisplay(
        originalText
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) return originalText[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      iteration += 1 / 2;
    }, speed);
  }, [originalText, speed]);

  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    timeoutRef.current.forEach(clearTimeout);
    timeoutRef.current = [];
    setDisplay(originalText);
  }, [originalText]);

  return { display, scramble, reset };
}
