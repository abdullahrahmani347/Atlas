"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/atlas/navbar";
import Hero from "@/components/atlas/hero";
import Features from "@/components/atlas/features";
import HowItWorks from "@/components/atlas/how-it-works";
import LiveDemo from "@/components/atlas/live-demo";
import Showcase from "@/components/atlas/showcase";
import Footer from "@/components/atlas/footer";
import ScrollProgress from "@/components/atlas/scroll-progress";
import BootLoader from "@/components/atlas/boot-loader";
import MobileDemoCta from "@/components/atlas/mobile-demo-cta";

export default function Home() {
  return (
    <div className="relative min-h-[100svh] flex flex-col bg-background text-foreground overflow-hidden">
      <BootLoader />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <LiveDemo />
        <Showcase />
      </main>
      <Footer />
      <MobileDemoCta />
    </div>
  );
}
