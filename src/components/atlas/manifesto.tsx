"use client";

import { motion } from "framer-motion";
import { Reveal } from "./reveal";

export default function Manifesto() {
  return (
    <section id="manifesto" className="relative py-[var(--space-section)] border-t border-border overflow-hidden">
      {/* Background — single restrained glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-accent/[0.04] blur-[160px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-2">
            <Reveal>
              <span className="label-mono text-accent">04 / Atlas</span>
            </Reveal>
          </div>

          <div className="lg:col-span-10">
            <Reveal delay={0.1}>
              <motion.blockquote className="text-h2 leading-[1.15] max-w-5xl">
                We watched too many talented people
                <br className="hidden sm:block" /> let their{" "}
                <span className="em-serif text-accent">best work die</span> in a
                Google Doc
                <br className="hidden sm:block" /> because the portfolio{" "}
                <span className="em-serif">never shipped.</span>
                <br />
                So we built the thing
                <br className="hidden sm:block" /> that ships it for them.
              </motion.blockquote>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 sm:mt-14 flex items-center gap-4">
                <div className="w-12 h-px bg-foreground/30" />
                <div>
                  <div className="font-serif text-lg">The Atlas team</div>
                  <div className="label-mono text-foreground/40 mt-0.5">Brooklyn · Lagos · Berlin · 2026</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
