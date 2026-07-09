"use client";

import { useEffect, useState } from "react";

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

    if (window.__atlasBooted) {
      return;
    }
    window.__atlasBooted = true;

    setShow(true);

    const t = setTimeout(() => setShow(false), 1400);
    const safety = setTimeout(() => setShow(false), 4000);

    return () => {
      clearTimeout(t);
      clearTimeout(safety);
    };
  }, []);

  if (!mounted) return null;

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08070C] pointer-events-none boot-fade-out"
      style={{ animation: "bootFadeOut 0.5s ease 0.9s forwards" }}
    >
      <style>{`
        @keyframes bootFadeOut {
          to { opacity: 0; transform: translateY(-10px); }
        }
        @keyframes bootLetterIn {
          from { transform: translateY(24px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes bootFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes bootProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/[0.08] blur-[120px]" />
      </div>

      {/* ATLAS letters */}
      <div className="flex items-center gap-0.5 mb-6 overflow-hidden">
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            className="font-serif text-4xl tracking-[0.1em] text-foreground"
            style={{
              animation: `bootLetterIn 0.45s ease ${0.15 + i * 0.06}s forwards`,
              opacity: 0,
            }}
          >
            {letter}
          </span>
        ))}
        <span
          className="font-serif text-4xl text-accent animate-blink ml-1"
          style={{ animation: "bootFadeIn 0.4s ease 0.5s forwards, blink 1.2s steps(2) 0.5s infinite", opacity: 0 }}
        >
          |
        </span>
      </div>

      {/* Tagline */}
      <p
        className="label-mono text-foreground/40 mb-8"
        style={{ animation: "bootFadeIn 0.4s ease 0.5s forwards", opacity: 0 }}
      >
        preparing your canvas
      </p>

      {/* Progress bar */}
      <div className="w-32 h-px bg-foreground/10 overflow-hidden">
        <div
          className="h-full bg-accent"
          style={{ animation: "bootProgress 1.1s ease 0.2s forwards" }}
        />
      </div>
    </div>
  );
}
