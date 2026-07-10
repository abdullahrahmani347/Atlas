"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./reveal";

function BigStat({
  value,
  label,
  caption,
}: {
  value: string;
  label: string;
  caption: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "-80px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
      <div className="lg:col-span-7">
        <div
          className="font-serif text-accent leading-none"
          style={{
            fontSize: "clamp(5rem, 14vw, 11rem)",
            letterSpacing: "-0.04em",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {value}
        </div>
      </div>
      <div className="lg:col-span-5 lg:pb-6">
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
          }}
        >
          <div className="font-serif text-2xl sm:text-3xl leading-tight mb-3">{label}</div>
          <p className="text-body text-foreground/55 leading-relaxed max-w-md">{caption}</p>
        </div>
      </div>
    </div>
  );
}

const TICKER_ITEMS = [
  "shipped to 47 countries",
  "average publish time · 1.2s",
  "12,400 portfolios and counting",
  "0 build steps",
  "privacy-first analytics",
  "custom domains included",
  "edited in 38 languages",
];

export default function Showcase() {
  return (
    <section className="relative py-[var(--space-section)] border-t border-border overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-12">
          <Reveal>
            <span className="label-mono text-accent">— in numbers</span>
          </Reveal>
        </div>

        <BigStat
          value="12,400"
          label="Portfolios shipped by people who'd rather ship than tweak."
          caption="Counted live, every minute of every day, since Atlas left private beta in March 2026. Each one drafted by AI, polished by its owner, deployed to a domain they actually own."
        />
      </div>

      <div className="mt-20 sm:mt-24 border-y border-border overflow-hidden py-3.5">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="label-mono text-foreground/40 flex items-center gap-12">
              {item}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
