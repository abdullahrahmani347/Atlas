"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/atlas/navbar";
import Hero from "@/components/atlas/hero";
import Capabilities from "@/components/atlas/features";
import HowItWorks from "@/components/atlas/how-it-works";
import LiveDemo from "@/components/atlas/live-demo";
import Manifesto from "@/components/atlas/manifesto";
import Showcase from "@/components/atlas/showcase";
import Footer from "@/components/atlas/footer";
import ScrollProgress from "@/components/atlas/scroll-progress";
import BootLoader from "@/components/atlas/boot-loader";
import MobileDemoCta from "@/components/atlas/mobile-demo-cta";
import CustomCursor from "@/components/atlas/custom-cursor";

export default function Home() {
  return (
    <div className="relative min-h-[100svh] flex flex-col bg-background text-foreground overflow-hidden">
      <BootLoader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Capabilities />
        <HowItWorks />
        <LiveDemo />
        <Manifesto />
        <Showcase />
      </main>
      <Footer />
      <MobileDemoCta />
    </div>
  );
}
