"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./reveal";
import Magnetic from "./magnetic";
import AnimatedSocials from "./animated-socials";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast({
      title: "You're on the list.",
      description: "We'll send your early-access invite within 24 hours.",
    });
    setEmail("");
  };

  return (
    <footer className="relative mt-auto border-t border-border">
      {/* Final CTA — editorial, restrained */}
      <section className="relative py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="label-mono text-accent">— one last thing</span>
                <h2 className="text-display mt-5 leading-[1.05]">
                  Stop tweaking.
                  <br />
                  <span className="em-serif text-foreground/50">Start getting hired.</span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <p className="text-lead text-foreground/65 mb-6 max-w-md">
                  Atlas builds the portfolio you'd build if you had a year and a
                  design team. Describe your work. Ship in minutes.
                </p>
                <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2 max-w-md">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@work.com"
                    className="flex-1 h-12 px-4 rounded-full bg-transparent border border-border text-base placeholder:text-foreground/40 focus:outline-none focus:border-accent transition-colors"
                  />
                  <Magnetic strength={0.3}>
                    <button
                      type="submit"
                      data-cursor="join"
                      className="h-12 px-6 rounded-full bg-foreground text-background font-medium text-sm hover:bg-accent transition-colors duration-300 whitespace-nowrap inline-flex items-center gap-2"
                    >
                      Get my invite
                      <ArrowRight className="w-4 h-4 arrow-shift" />
                    </button>
                  </Magnetic>
                </form>
                <p className="text-xs text-foreground/40 mt-3">
                  No spam. One invite email. Unsubscribe with one click.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Masthead — magazine colophon style */}
      <div className="border-t border-border py-12 sm:py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10">
            {/* Wordmark + tagline */}
            <div className="col-span-2 md:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <img
                  src="/logo-mark.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-[10px]"
                  draggable={false}
                />
                <span className="font-serif text-4xl tracking-tight leading-none">Atlas</span>
                <span className="text-accent text-4xl leading-none">.</span>
              </div>
              <p className="font-serif italic text-lg text-foreground/60 max-w-xs leading-snug">
                The portfolio builder for people who'd rather ship than tweak.
              </p>
              <AnimatedSocials />
            </div>

            {/* Issue / Index */}
            <div className="md:col-span-3">
              <div className="label-mono text-foreground/40 mb-4">Index</div>
              <ul className="space-y-2 text-sm">
                <li><a href="#capabilities" className="link-underline text-foreground/70 hover:text-foreground">01 — Capabilities</a></li>
                <li><a href="#process" className="link-underline text-foreground/70 hover:text-foreground">02 — Process</a></li>
                <li><a href="/builder" className="link-underline text-foreground/70 hover:text-foreground">03 — Builder</a></li>
                <li><a href="#manifesto" className="link-underline text-foreground/70 hover:text-foreground">04 — Atlas</a></li>
              </ul>
            </div>

            {/* Colophon */}
            <div className="md:col-span-4">
              <div className="label-mono text-foreground/40 mb-4">Colophon</div>
              <p className="text-sm text-foreground/60 leading-relaxed mb-4">
                Set in <span className="font-serif italic">Instrument Serif</span> & Inter. Rendered with CSS & Framer Motion. Drafted by an AI that read 4,000 portfolios so you don't have to write one from scratch.
              </p>
              <div className="flex items-center gap-2 text-xs text-foreground/40">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                All systems operational
              </div>
            </div>
          </div>

          {/* Bottom rule */}
          <div className="rule mt-10 mb-6" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-foreground/40">
            <div className="flex items-center gap-4">
              <span className="label-mono">© 2026 Atlas Labs</span>
              <span className="hidden sm:inline text-foreground/20">/</span>
              <a href="#" className="label-mono hover:text-foreground">Privacy</a>
              <a href="#" className="label-mono hover:text-foreground">Terms</a>
            </div>
            <div className="label-mono">Brooklyn · Lagos · Berlin</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
