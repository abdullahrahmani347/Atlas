"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

declare global {
  interface Window {
    __atlasBooted?: boolean;
  }
}

const LETTERS = "ATLAS".split("");

/**
 * Plays once per full page load.
 * Uses a window-level flag so HMR / Fast Refresh in dev does NOT replay it,
 * but a real browser refresh (new page load) always will.
 */
export default function BootLoader() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return true; // SSR always renders
    return !window.__atlasBooted; // Client skips if already booted (HMR)
  });

  useEffect(() => {
    if (!show) return;
    window.__atlasBooted = true;
    const t = setTimeout(() => setShow(false), 1500);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05030f] pointer-events-none"
        >
          {/* Background glow */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-atlas-violet/20 blur-[120px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-atlas-cyan/15 blur-[80px]" />
          </div>

          {/* Floating sparkles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${20 + i * 12}%`,
                top: `${30 + (i % 3) * 18}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [0, -20, -40],
              }}
              transition={{
                duration: 2,
                delay: i * 0.15,
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: ["#7C3AED", "#06B6D4", "#EC4899"][i % 3],
                  boxShadow: `0 0 8px ${["#7C3AED", "#06B6D4", "#EC4899"][i % 3]}`,
                }}
              />
            </motion.div>
          ))}

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-6"
          >
            {/* Rotating gradient ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-3 rounded-2xl opacity-70"
              style={{
                background:
                  "conic-gradient(from 0deg, #7C3AED, #06B6D4, #EC4899, #7C3AED)",
                filter: "blur(8px)",
              }}
            />
            {/* Logo core */}
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-atlas-violet to-atlas-cyan flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* ATLAS letters */}
          <div className="flex gap-1 mb-5 overflow-hidden">
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.4,
                  delay: 0.3 + i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display font-bold text-3xl tracking-[0.15em] text-foreground"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="text-xs text-foreground/50 tracking-[0.2em] uppercase mb-6"
          >
            Preparing your canvas
          </motion.p>

          {/* Progress bar */}
          <div className="w-44 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
                boxShadow: "0 0 8px rgba(6, 182, 212, 0.6)",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
