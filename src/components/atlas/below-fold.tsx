"use client";

import Capabilities from "@/components/atlas/features";
import HowItWorks from "@/components/atlas/how-it-works";
import LiveDemo from "@/components/atlas/live-demo";
import Manifesto from "@/components/atlas/manifesto";
import Showcase from "@/components/atlas/showcase";
import Footer from "@/components/atlas/footer";
import MobileDemoCta from "@/components/atlas/mobile-demo-cta";

/**
 * All below-the-fold components in a single chunk.
 * This reduces the number of simultaneous webpack compilations
 * from 7 to 1, preventing the dev server from running out of memory.
 */
export default function BelowFold() {
  return (
    <>
      <main className="flex-1">
        <Capabilities />
        <HowItWorks />
        <LiveDemo />
        <Manifesto />
        <Showcase />
      </main>
      <Footer />
      <MobileDemoCta />
    </>
  );
}
