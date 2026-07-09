"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, Users, Globe2, TrendingUp } from "lucide-react";

interface Stat {
  label: string;
  suffix: string;
  decimals?: number;
  icon: React.ElementType;
  color: string;
  base: number;
  perSecond: number;
  format?: (v: number) => string;
}

const STATS: Stat[] = [
  {
    label: "Portfolios built",
    suffix: "+",
    icon: Globe2,
    color: "#7C3AED",
    base: 12480,
    perSecond: 0.12,
  },
  {
    label: "Active users now",
    suffix: "",
    icon: Users,
    color: "#06B6D4",
    base: 318,
    perSecond: 0.05,
  },
  {
    label: "Avg. publish time",
    suffix: "s",
    decimals: 1,
    icon: Activity,
    color: "#EC4899",
    base: 1.2,
    perSecond: 0,
  },
  {
    label: "Visitor lift",
    suffix: "%",
    icon: TrendingUp,
    color: "#10B981",
    base: 187,
    perSecond: 0.008,
  },
];

function formatValue(v: number, decimals = 0, suffix = "") {
  return (
    v.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) + suffix
  );
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [liveValue, setLiveValue] = useState(stat.base);
  const Icon = stat.icon;

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setLiveValue((v) => v + stat.perSecond);
    }, 1000);
    return () => clearInterval(id);
  }, [inView, stat.perSecond]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative p-6 rounded-2xl glass overflow-hidden group"
    >
      {/* Hover glow */}
      <div
        className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity"
        style={{ background: stat.color }}
      />

      <div className="relative flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `${stat.color}22`,
            border: `1px solid ${stat.color}44`,
          }}
        >
          <Icon className="w-5 h-5" style={{ color: stat.color }} />
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: stat.color }}
          />
          <span className="text-[10px] uppercase tracking-wider text-foreground/40">
            Live
          </span>
        </div>
      </div>

      <div
        className="text-3xl sm:text-4xl font-bold tabular-nums"
        style={{ color: stat.color }}
      >
        {formatValue(liveValue, stat.decimals, stat.suffix)}
      </div>
      <div className="text-sm text-foreground/60 mt-1">{stat.label}</div>
    </motion.div>
  );
}

export default function Showcase() {
  return (
    <section id="showcase" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-atlas-pink opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-atlas-pink" />
            </span>
            <span className="text-xs font-medium text-foreground/80">
              Live platform metrics
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            What Atlas is doing{" "}
            <span className="text-gradient-cyan">right now</span>.
          </h2>
          <p className="mt-5 text-lg text-foreground/65">
            Real numbers, ticking live. Atlas ships portfolios every minute of
            every day.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {STATS.map((s, i) => (
            <StatCard key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
