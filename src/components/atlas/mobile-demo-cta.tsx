"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

/**
 * Mobile-only floating CTA that appears after the user scrolls past the hero
 * and hides once they reach the demo section. Makes the "hand them your phone"
 * demo moment one tap away.
 */
export default function MobileDemoCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const demo = document.getElementById("demo");
      const demoTop = demo ? demo.getBoundingClientRect().top + window.scrollY : 3500;
      // Show after hero (~600px), hide once user is inside the demo section
      setVisible(y > 600 && y < demoTop - 200);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#demo"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-atlas-violet to-atlas-cyan text-white text-sm font-semibold shadow-[0_8px_30px_rgba(124,58,237,0.5)] active:scale-95 transition-transform"
        >
          <Sparkles className="w-4 h-4" />
          Try Atlas live
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
