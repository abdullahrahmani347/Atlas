"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";
import GuidedOnboarding from "@/components/atlas/guided-onboarding";
import ScrollProgress from "@/components/atlas/scroll-progress";
import CustomCursor from "@/components/atlas/custom-cursor";

// Load the builder UI client-side only to prevent SSR memory issues
const BuilderUI = dynamic(() => import("@/components/atlas/builder-ui"), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-foreground/20 border-t-accent animate-spin" />
        <span className="label-mono text-foreground/30">loading builder…</span>
      </div>
    </div>
  ),
});

export default function BuilderPage() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<"role" | "import">("role");
  const [onboardingDone, setOnboardingDone] = useState(false);
  const { heroHeadline } = usePortfolioStore();

  useEffect(() => {
    // Show onboarding on first visit to /builder if no portfolio content exists
    if (!heroHeadline && !onboardingDone) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowOnboarding(true);
    }
  }, [heroHeadline, onboardingDone]);

  return (
    <div className="min-h-[100svh] flex flex-col bg-background text-foreground">
      <ScrollProgress />
      <CustomCursor />

      {/* Builder header — distinct from landing page nav */}
      <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-border">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-foreground/60 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to site</span>
          </Link>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-1.5">
            <img
              src="/logo-mark.svg"
              alt=""
              width={20}
              height={20}
              className="w-5 h-5 rounded-[5px]"
              draggable={false}
            />
            <span className="font-serif text-lg leading-none">Atlas</span>
            <span className="text-accent text-lg leading-none">.</span>
            <span className="label-mono text-foreground/40 ml-1">builder</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full glass">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="label-mono text-foreground/50 text-[10px]">
              {heroHeadline ? "editing" : "new"}
            </span>
          </div>
        </div>
      </header>

      {/* Builder body */}
      <div className="flex-1">
        <BuilderUI />
      </div>

      {/* Onboarding modal */}
      {showOnboarding && (
        <GuidedOnboarding
          initialStep={onboardingStep}
          onComplete={(prompt) => {
            setShowOnboarding(false);
            setOnboardingDone(true);
            // Pass the prompt to the builder via a global event
            window.dispatchEvent(new CustomEvent("atlas:onboarding-complete", { detail: prompt }));
          }}
          onClose={() => {
            setShowOnboarding(false);
            setOnboardingDone(true);
          }}
        />
      )}
    </div>
  );
}
