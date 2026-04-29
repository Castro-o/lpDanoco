"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Loader from "./Loader";

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);

  const onFinish = useCallback(() => setLoaded(true), []);

  return (
    <>
      {!loaded && <Loader onFinish={onFinish} />}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </>
  );
}
