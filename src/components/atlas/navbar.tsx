"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Live demo", href: "#demo" },
  { label: "Metrics", href: "#showcase" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2.5" : "py-4"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <nav
          className={`flex items-center justify-between rounded-2xl px-3 sm:px-4 py-2.5 transition-all duration-500 ${
            scrolled ? "glass-strong shadow-2xl shadow-black/40" : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group relative"
            aria-label="Atlas home"
          >
            <motion.div
              whileHover={{ rotate: 90, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-atlas-violet to-atlas-cyan flex items-center justify-center"
            >
              <Sparkles className="w-4.5 h-4.5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-atlas-violet to-atlas-cyan blur-md opacity-50 -z-10 group-hover:opacity-80 transition-opacity" />
            </motion.div>
            <span className="font-display font-bold text-xl tracking-tight">
              Atlas
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-2 text-sm text-foreground/70 hover:text-foreground rounded-lg transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-px bg-gradient-to-r from-atlas-violet to-atlas-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-foreground/80 hover:text-foreground hover:bg-white/5"
            >
              Sign in
            </Button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-atlas-violet to-atlas-cyan text-white hover:shadow-[0_0_24px_rgba(124,58,237,0.5)] border-0 transition-shadow"
            >
              Start building
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 -mr-1 text-foreground rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.div
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </nav>

        {/* Mobile sheet */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden fixed inset-0 top-0 bg-background/60 backdrop-blur-sm z-40"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="md:hidden mt-2 glass-strong rounded-2xl overflow-hidden relative z-50"
              >
                <div className="flex flex-col p-2">
                  {NAV_LINKS.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + i * 0.05 }}
                      className="px-4 py-3.5 text-foreground/80 hover:text-foreground hover:bg-white/5 rounded-xl transition-colors flex items-center justify-between"
                    >
                      <span className="text-base">{link.label}</span>
                      <span className="text-foreground/30 text-xs">↗</span>
                    </motion.a>
                  ))}
                  <div className="grid grid-cols-2 gap-2 p-2 pt-3 mt-1 border-t border-white/10">
                    <Button variant="ghost" size="sm" className="w-full">
                      Sign in
                    </Button>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-atlas-violet to-atlas-cyan text-white border-0 w-full"
                    >
                      Start building
                    </Button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
