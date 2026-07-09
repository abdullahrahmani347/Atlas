import dynamic from "next/dynamic";
import Navbar from "@/components/atlas/navbar";
import Hero from "@/components/atlas/hero";
import ScrollProgress from "@/components/atlas/scroll-progress";
import BootLoader from "@/components/atlas/boot-loader";
import CustomCursor from "@/components/atlas/custom-cursor";

// Lazy-load below-the-fold components to reduce initial JS bundle size
// This prevents the dev server from running out of memory during compilation
const Capabilities = dynamic(() => import("@/components/atlas/features"));
const HowItWorks = dynamic(() => import("@/components/atlas/how-it-works"));
const LiveDemo = dynamic(() => import("@/components/atlas/live-demo"));
const Manifesto = dynamic(() => import("@/components/atlas/manifesto"));
const Showcase = dynamic(() => import("@/components/atlas/showcase"));
const Footer = dynamic(() => import("@/components/atlas/footer"));
const MobileDemoCta = dynamic(() => import("@/components/atlas/mobile-demo-cta"));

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
