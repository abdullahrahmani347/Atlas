"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, Zap, ChevronDown } from "lucide-react";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-atlas-violet/40 border-t-atlas-violet animate-spin" />
        <div className="absolute inset-0 w-16 h-16 rounded-full bg-atlas-violet/20 blur-2xl animate-pulse" />
      </div>
    </div>
  ),
});

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col items-center justify-center pt-28 sm:pt-32 pb-16 sm:pb-12 overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-atlas-violet/20 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-atlas-cyan/15 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-6 items-center">
          {/* Left: copy */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-atlas-cyan opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-atlas-cyan" />
              </span>
              <span className="text-xs font-medium text-foreground/80 tracking-wide">
                v2.0 — Now with live AI co-pilot
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-display"
            >
              Build your portfolio
              <br className="hidden sm:block" /> with{" "}
              <span className="text-gradient-violet">AI</span> in minutes.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 sm:mt-6 text-lead text-foreground/70 max-w-xl mx-auto lg:mx-0"
            >
              Atlas designs, writes, and ships a portfolio that gets you hired —
              the way a senior designer would if you had a year and a budget.
              You just describe your work.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center gap-3 lg:justify-start justify-center"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-atlas-violet to-atlas-cyan text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.55)] border-0 group w-full sm:w-auto"
                asChild
              >
                <a href="#demo">
                  Try the live AI demo
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass border-white/15 hover:bg-white/5 group w-full sm:w-auto"
                asChild
              >
                <a href="#how">
                  <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Watch how it works
                </a>
              </Button>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4 sm:gap-6 text-sm text-foreground/60"
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-atlas-cyan" />
                <span>240+ templates</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/10" />
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-atlas-violet" />
                <span>AI-generated copy</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/10" />
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["#7C3AED", "#06B6D4", "#EC4899"].map((c, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-background"
                      style={{ background: c }}
                    />
                  ))}
                </div>
                <span>12,400+ built</span>
              </div>
            </motion.div>
          </div>

          {/* Right: 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[340px] sm:h-[460px] lg:h-[600px] order-1 lg:order-2"
          >
            <HeroScene />
            {/* Drag hint — desktop only */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="hidden sm:flex absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] text-foreground/50 glass px-3 py-1.5 rounded-full items-center gap-1.5"
            >
              <span className="w-1 h-1 rounded-full bg-atlas-cyan animate-pulse" />
              Drag to rotate · Auto-orbit enabled
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#features"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-foreground/40 hover:text-foreground/70 transition-colors"
        aria-label="Scroll to explore"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] mb-1">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.a>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
