"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function MobileDemoCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const demo = document.getElementById("demo");
      const demoTop = demo ? demo.getBoundingClientRect().top + window.scrollY : 3500;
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
          className="md:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-background text-sm font-medium shadow-[0_8px_30px_rgba(255,92,57,0.4)] active:scale-95 transition-transform"
        >
          Try Atlas live
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
