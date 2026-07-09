"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, Zap } from "lucide-react";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border-2 border-atlas-violet border-t-transparent animate-spin" />
    </div>
  ),
});

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-12 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-atlas-violet/20 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-atlas-cyan/15 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-atlas-cyan opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-atlas-cyan" />
              </span>
              <span className="text-xs font-medium text-foreground/80">
                v2.0 — Now with live AI co-pilot
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Build your portfolio
              <br />
              with{" "}
              <span className="text-gradient-violet">AI</span> in minutes.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-foreground/70 max-w-xl mx-auto lg:mx-0">
              Atlas designs, writes, and ships a portfolio that gets you hired —
              the way a senior designer would if you had a year and a budget. You
              just describe your work.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 lg:justify-start justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-atlas-violet to-atlas-cyan text-white hover:opacity-90 border-0 glow-violet group"
                asChild
              >
                <a href="#demo">
                  Try the live AI demo
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass border-white/15 hover:bg-white/5 group"
                asChild
              >
                <a href="#how">
                  <Play className="w-4 h-4 mr-2" />
                  Watch how it works
                </a>
              </Button>
            </div>

            {/* Trust strip */}
            <div className="mt-10 flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-6 text-sm text-foreground/60">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-atlas-cyan" />
                <span>240+ templates</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-atlas-violet" />
                <span>AI-generated copy</span>
              </div>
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
                <span>12,400+ portfolios built</span>
              </div>
            </div>
          </motion.div>

          {/* Right: 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative h-[420px] sm:h-[520px] lg:h-[620px]"
          >
            <HeroScene />
            {/* Drag hint */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-foreground/50 glass px-3 py-1.5 rounded-full">
              Drag to rotate · Auto-orbit enabled
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
