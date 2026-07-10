"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/atlas/navbar";
import Hero from "@/components/atlas/hero";
import ScrollProgress from "@/components/atlas/scroll-progress";
import BootLoader from "@/components/atlas/boot-loader";
import CustomCursor from "@/components/atlas/custom-cursor";

// BelowFold is loaded client-side only (ssr: false)
// This prevents the server from compiling all the interactive components
// during SSR, reducing memory pressure
const BelowFold = dynamic(() => import("@/components/atlas/below-fold"), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center py-20">
      <div className="label-mono text-foreground/30">loading…</div>
    </div>
  ),
});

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
