"use client";

import { useEffect, useRef, useState } from "react";

// Minimal hooks that replace framer-motion hooks with CSS/JS equivalents

export function useInView(ref: React.RefObject<HTMLElement>, options?: { once?: boolean; margin?: string }) {
  const [inView, setInView] = useState(false);
  const once = options?.once ?? true;

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: options?.margin || "0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, once, options?.margin]);

  return inView;
}

export function useScroll() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { scrollYProgress: { get: () => progress, set: () => {} } };
}

export function useSpring(value: any, _config?: any) {
  return value;
}

export function useMotionValue(initial: number) {
  return { get: () => initial, set: () => {} };
}

export function useAnimation() {
  return {
    start: () => {},
    stop: () => {},
  };
}
