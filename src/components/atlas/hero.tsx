"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Magnetic from "./magnetic";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border border-foreground/20 border-t-accent animate-spin" />
    </div>
  ),
});

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-center pt-32 pb-16 overflow-hidden"
    >
      {/* Background — restrained */}
      <div className="absolute inset-0 grid-bg-fine opacity-60 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/[0.06] blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Top meta line */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between mb-10 sm:mb-14"
        >
          <span className="label-mono text-foreground/40">A studio for the work you actually did</span>
          <span className="label-mono text-foreground/40 hidden sm:inline">v2.0 · 2026</span>
        </motion.div>

        {/* Editorial asymmetric headline */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-display"
            >
              The portfolio
              <br />
              <span className="em-serif text-accent">that finally</span>
              <br />
              sounds like you.
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pb-3"
          >
            <p className="text-lead text-foreground/70 max-w-md">
              Atlas drafts the headline, the about, the project list, the
              call-to-action — in the voice a senior writer would have charged
              you four figures for. You describe the work. We do the rest, in
              the time it takes to make coffee.
            </p>

            <div className="mt-7 flex items-center gap-5">
              <Magnetic strength={0.4}>
                <a
                  href="#demo"
                  data-cursor="try"
                  className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-foreground text-background font-medium text-sm hover:bg-accent transition-colors duration-300"
                >
                  Write mine now
                  <span className="arrow-shift">→</span>
                </a>
              </Magnetic>
              <a
                href="#process"
                className="link-underline text-sm text-foreground/70 hover:text-foreground"
              >
                How it works
              </a>
            </div>
          </motion.div>
        </div>

        {/* 3D scene — full-bleed-ish, below the fold of the headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 sm:mt-16 h-[300px] sm:h-[420px] lg:h-[520px]"
        >
          <HeroScene />

          {/* Caption strip — editorial */}
          <div className="hidden sm:flex absolute bottom-0 left-0 right-0 items-center justify-between text-foreground/40">
            <span className="label-mono">fig. 01 — the atlas core, rendering live</span>
            <span className="label-mono flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent animate-pulse" />
              drag to rotate
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue — minimal */}
      <motion.a
        href="#capabilities"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/40 hover:text-foreground/70 transition-colors"
        aria-label="Scroll to explore"
      >
        <span className="label-mono">scroll</span>
        <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.div>
      </motion.a>
    </section>
  );
}
