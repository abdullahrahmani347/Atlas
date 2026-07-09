"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/atlas/navbar";
import Hero from "@/components/atlas/hero";
import ScrollProgress from "@/components/atlas/scroll-progress";
import BootLoader from "@/components/atlas/boot-loader";
import CustomCursor from "@/components/atlas/custom-cursor";

// Single dynamic import for ALL below-the-fold components
// SSR enabled so everything compiles in one pass during initial request
const BelowFold = dynamic(() => import("@/components/atlas/below-fold"));

export default function Home() {
  return (
    <div className="relative min-h-[100svh] flex flex-col bg-background text-foreground overflow-hidden">
      <BootLoader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <BelowFold />
    </div>
  );
}
