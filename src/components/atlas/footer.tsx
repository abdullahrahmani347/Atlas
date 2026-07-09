"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Sparkles,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./reveal";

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
      <section className="relative py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 text-center border-gradient">
              <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-atlas-violet/30 via-atlas-cyan/20 to-atlas-pink/20" />
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-atlas-violet/30 blur-[100px]" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6"
              >
                <Sparkles className="w-3.5 h-3.5 text-atlas-cyan" />
                <span className="text-xs font-medium text-foreground/80 tracking-wide">
                  Launch week — 40% off lifetime
                </span>
              </motion.div>

              <h2 className="text-h2 mb-5">
                Stop tweaking your portfolio.
                <br className="hidden sm:block" />{" "}
                <span className="text-gradient-violet">Start getting hired.</span>
              </h2>
              <p className="text-lead text-foreground/70 max-w-2xl mx-auto mb-8">
                Atlas builds the portfolio you'd build if you had a year and a
                design team. Describe your work. Ship in minutes.
              </p>

              <form
                onSubmit={submit}
                className="flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-xl mx-auto"
              >
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@work.com"
                  className="flex-1 glass border-white/15 bg-white/5 h-12 text-base"
                />
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-atlas-violet to-atlas-cyan text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.55)] border-0 group whitespace-nowrap h-12"
                >
                  Get my invite
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
              <p className="text-xs text-foreground/50 mt-4">
                No spam. One invite email. Unsubscribe with one click.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer links */}
      <div className="border-t border-white/10 py-10 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-10">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-atlas-violet to-atlas-cyan flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight">
                  Atlas
                </span>
              </div>
              <p className="text-sm text-foreground/60 max-w-xs leading-relaxed">
                The AI-native portfolio builder. Describe your work. Ship a
                portfolio that gets you hired.
              </p>
              <div className="flex items-center gap-3 mt-5">
                {[Twitter, Github, Linkedin].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ y: -2, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-lg glass flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-white/10 transition-colors"
                    aria-label="social link"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3.5">Product</h4>
              <ul className="space-y-2.5 text-sm text-foreground/60">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#how" className="hover:text-foreground transition-colors">How it works</a></li>
                <li><a href="#demo" className="hover:text-foreground transition-colors">Live demo</a></li>
                <li><a href="#showcase" className="hover:text-foreground transition-colors">Metrics</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-3.5">Company</h4>
              <ul className="space-y-2.5 text-sm text-foreground/60">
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
