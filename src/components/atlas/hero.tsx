"use client";

import { ArrowDown } from "lucide-react";
import HeroScene from "./hero-scene";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-center pt-32 pb-16 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg-fine opacity-60 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/[0.06] blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Top meta line */}
        <div
          className="flex items-center justify-between mb-10 sm:mb-14"
          style={{ animation: "heroFadeIn 0.6s ease forwards", opacity: 0 }}
        >
          <span className="label-mono text-foreground/40">A studio for the work you actually did</span>
          <span className="label-mono text-foreground/40 hidden sm:inline">v2.0 · 2026</span>
        </div>

        {/* Editorial asymmetric headline */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <h1
              className="text-display"
              style={{ animation: "heroFadeIn 0.8s ease 0.1s forwards", opacity: 0 }}
            >
              The portfolio
              <br />
              <span className="em-serif text-accent">that finally</span>
              <br />
              sounds like you.
            </h1>
          </div>

          <div
            className="lg:col-span-5 lg:pb-3"
            style={{ animation: "heroFadeIn 0.8s ease 0.3s forwards", opacity: 0 }}
          >
            <p className="text-lead text-foreground/70 max-w-md">
              Atlas drafts the headline, the about, the project list, the
              call-to-action — in the voice a senior writer would have charged
              you four figures for. You describe the work. We do the rest, in
              the time it takes to make coffee.
            </p>

            <div className="mt-7 flex items-center gap-5">
              <a
                href="/builder"
                data-cursor="try"
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-foreground text-background font-medium text-sm hover:bg-accent transition-colors duration-300"
              >
                Write mine now
                <span className="arrow-shift">→</span>
              </a>
              <a
                href="#process"
                className="link-underline text-sm text-foreground/70 hover:text-foreground"
              >
                How it works
              </a>
            </div>
          </div>
        </div>

        {/* Hero scene */}
        <div
          className="relative mt-12 sm:mt-16 h-[300px] sm:h-[420px] lg:h-[520px]"
          style={{ animation: "heroFadeIn 1.2s ease 0.5s forwards", opacity: 0 }}
        >
          <HeroScene />

          <div className="hidden sm:flex absolute bottom-0 left-0 right-0 items-center justify-between text-foreground/40">
            <span className="label-mono">fig. 01 — the atlas core, rendering live</span>
            <span className="label-mono flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent animate-pulse" />
              auto-orbit enabled
            </span>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#capabilities"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/40 hover:text-foreground/70 transition-colors"
        style={{ animation: "heroFadeIn 0.6s ease 1.4s forwards", opacity: 0 }}
        aria-label="Scroll to explore"
      >
        <span className="label-mono">scroll</span>
        <div style={{ animation: "scrollBounce 1.8s ease-in-out infinite" }}>
          <ArrowDown className="w-3.5 h-3.5" />
        </div>
      </a>

      <style>{`
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(4px); }
        }
      `}</style>
    </section>
  );
}
