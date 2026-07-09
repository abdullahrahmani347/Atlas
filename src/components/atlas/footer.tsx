"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles, Github, Twitter, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
    <footer className="relative mt-auto">
      {/* Final CTA banner */}
      <section className="relative py-24 sm:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden p-10 sm:p-16 text-center border-gradient"
          >
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-gradient-to-br from-atlas-violet/30 via-atlas-cyan/20 to-atlas-pink/20" />
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-atlas-violet/30 blur-[100px]" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6">
              <Sparkles className="w-3.5 h-3.5 text-atlas-cyan" />
              <span className="text-xs font-medium text-foreground/80">
                Launch week — 40% off lifetime
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight mb-5">
              Stop tweaking your portfolio.
              <br />
              <span className="text-gradient-violet">Start getting hired.</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-8">
              Atlas builds the portfolio you'd build if you had a year and a
              design team. Describe your work. Ship in minutes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@work.com"
                className="flex-1 glass border-white/15 bg-white/5"
              />
              <Button
                size="lg"
                className="bg-gradient-to-r from-atlas-violet to-atlas-cyan text-white hover:opacity-90 border-0 glow-violet whitespace-nowrap"
                onClick={submit as any}
              >
                Get my invite
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <p className="text-xs text-foreground/50 mt-4">
              No spam. One invite email. Unsubscribe with one click.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer links */}
      <div className="border-t border-white/10 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-atlas-violet to-atlas-cyan flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">Atlas</span>
              </div>
              <p className="text-sm text-foreground/60 max-w-xs">
                The AI-native portfolio builder. Describe your work. Ship a
                portfolio that gets you hired.
              </p>
              <div className="flex items-center gap-3 mt-5">
                {[Twitter, Github, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-lg glass flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-white/10 transition-colors"
                    aria-label="social link"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#how" className="hover:text-foreground transition-colors">How it works</a></li>
                <li><a href="#demo" className="hover:text-foreground transition-colors">Live demo</a></li>
                <li><a href="#showcase" className="hover:text-foreground transition-colors">Metrics</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground/50">
            <div>© 2026 Atlas Labs, Inc. Built for people who'd rather ship than tweak.</div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-atlas-cyan animate-pulse" />
              All systems operational
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
