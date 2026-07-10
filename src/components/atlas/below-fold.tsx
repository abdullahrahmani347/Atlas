"use client";

import Capabilities from "@/components/atlas/features";
import HowItWorks from "@/components/atlas/how-it-works";
import LiveDemo from "@/components/atlas/live-demo";
import Manifesto from "@/components/atlas/manifesto";
import Showcase from "@/components/atlas/showcase";
import ExampleGallery from "@/components/atlas/example-gallery";
import Pricing from "@/components/atlas/pricing";
import Faq from "@/components/atlas/faq";
import Comparison from "@/components/atlas/comparison";
import Testimonials from "@/components/atlas/testimonials";
import Footer from "@/components/atlas/footer";
import MobileDemoCta from "@/components/atlas/mobile-demo-cta";

/**
 * All below-the-fold components in a single chunk.
 * This reduces the number of simultaneous webpack compilations
 * from many to 1, preventing the dev server from running out of memory.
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
        <ExampleGallery />
        <Pricing />
        <Comparison />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
      <MobileDemoCta />
    </>
  );
}
