"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

declare global {
  interface Window {
    __atlasBooted?: boolean;
  }
}

const LETTERS = "ATLAS".split("");

export default function BootLoader() {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);

    // If already booted (HMR), don't show
    if (window.__atlasBooted) {
      return;
    }
    window.__atlasBooted = true;

    // Show the boot loader
    setShow(true);

    // Hide after 1.4s
    const t = setTimeout(() => setShow(false), 1400);

    // Safety net: force-hide after 4s no matter what
    const safety = setTimeout(() => setShow(false), 4000);

    return () => {
      clearTimeout(t);
      clearTimeout(safety);
    };
  }, []);

  // Don't render until mounted (prevents hydration mismatch)
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08070C] pointer-events-none"
        >
          {/* Background glow — single accent */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/[0.08] blur-[120px]" />
          </div>

          {/* ATLAS letters — serif, with blinking cursor */}
          <div className="flex items-center gap-0.5 mb-6 overflow-hidden">
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.45,
                  delay: 0.15 + i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-serif text-4xl tracking-[0.1em] text-foreground"
              >
                {letter}
              </motion.span>
            ))}
            {/* Blinking cursor */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-serif text-4xl text-accent animate-blink ml-1"
            >
              |
            </motion.span>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="label-mono text-foreground/40 mb-8"
          >
            preparing your canvas
          </motion.p>

          {/* Progress bar — thin, accent */}
          <div className="w-32 h-px bg-foreground/10 overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-accent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
