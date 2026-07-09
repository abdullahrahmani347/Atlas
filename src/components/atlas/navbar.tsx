"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Magnetic from "./magnetic";
import PortfolioDropdown from "./portfolio-dropdown";

const NAV_LINKS = [
  { label: "Capabilities", href: "#capabilities", n: "01" },
  { label: "Process", href: "#process", n: "02" },
  { label: "Live", href: "#demo", n: "03" },
  { label: "Atlas", href: "#manifesto", n: "04" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <nav
          className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
            scrolled ? "glass-strong" : "bg-transparent"
          }`}
        >
          {/* Logo — wordmark, no icon */}
          <a
            href="#top"
            className="flex items-baseline gap-1.5 group"
            aria-label="Atlas home"
          >
            <span className="font-serif text-2xl tracking-tight">Atlas</span>
            <span className="text-accent text-2xl leading-none">.</span>
            <span className="label-mono text-foreground/40 hidden sm:inline ml-1">
              est. 2026
            </span>
          </a>

          {/* Desktop nav — mono labels with section numbers */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group flex items-baseline gap-1.5 px-3 py-1.5 rounded-full hover:bg-foreground/[0.04] transition-colors"
              >
                <span className="label-mono text-accent/70 group-hover:text-accent transition-colors">
                  {link.n}
                </span>
                <span className="text-sm text-foreground/75 group-hover:text-foreground transition-colors">
                  {link.label}
                </span>
              </a>
            ))}
          </div>

          {/* Desktop CTA — minimal, magnetic */}
          <div className="hidden md:flex items-center gap-2">
            <PortfolioDropdown />
            <Magnetic strength={0.4}>
              <a
                href="#demo"
                data-cursor="try"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-sm font-medium hover:bg-accent hover:text-background transition-colors duration-300"
              >
                Start writing
                <span className="arrow-shift">→</span>
              </a>
            </Magnetic>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 -mr-1 rounded-full hover:bg-foreground/5 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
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
                className="md:hidden fixed inset-0 top-0 bg-background/70 backdrop-blur-sm z-40"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="md:hidden mt-2 glass-strong rounded-3xl overflow-hidden relative z-50"
              >
                <div className="flex flex-col p-3">
                  {NAV_LINKS.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + i * 0.05 }}
                      className="px-4 py-3.5 hover:bg-foreground/[0.04] rounded-2xl transition-colors flex items-center gap-3"
                    >
                      <span className="label-mono text-accent">{link.n}</span>
                      <span className="font-serif text-lg">{link.label}</span>
                    </motion.a>
                  ))}
                  <div className="h-px bg-border my-2" />
                  <div className="px-4 py-2">
                    <PortfolioDropdown />
                  </div>
                  <a
                    href="#demo"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 px-4 py-3.5 rounded-2xl bg-foreground text-background text-center font-medium"
                  >
                    Start writing →
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
