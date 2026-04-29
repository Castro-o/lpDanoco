"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*<>{}[]";
const TEXT = "DANOCO";

export default function Loader({ onFinish }: { onFinish: () => void }) {
  const [display, setDisplay] = useState(TEXT);
  const [visible, setVisible] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    // Scramble immediately
    setDisplay(
      TEXT.split("").map(() => CHARS[Math.floor(Math.random() * CHARS.length)]).join("")
    );

    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setDisplay(
        TEXT.split("")
          .map((char, index) => {
            if (index < iteration) return TEXT[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= TEXT.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        // Text decoded — push up immediately
        setTimeout(() => {
          setVisible(false);
          setTimeout(onFinish, 500);
        }, 300);
      }

      iteration += 0.5;
    }, 40);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{ background: "#FF6A00", cursor: "none" }}
        >
          <span
            className="text-[clamp(3rem,12vw,10rem)] font-bold uppercase tracking-[0.02em] text-[#060608]"
            style={{ fontFamily: "'AOT Lost Contact', var(--font-display)" }}
          >
            {display}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
