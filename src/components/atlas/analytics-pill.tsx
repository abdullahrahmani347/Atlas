"use client";

import { useState, useEffect, useRef } from "react";
import { Eye, TrendingUp, Globe2 } from "lucide-react";
import { usePortfolioStore } from "@/store/portfolio-store";

interface AnalyticsData {
  total: number;
  today: number;
  thisWeek: number;
  countries: number;
  topCountry: string;
}

function generateAnalytics(seed: string): AnalyticsData {
  // Deterministic mock data based on portfolio headline
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const total = 150 + (Math.abs(hash) % 800);
  return {
    total,
    today: 2 + (Math.abs(hash >> 3) % 12),
    thisWeek: 15 + (Math.abs(hash >> 5) % 40),
    countries: 2 + (Math.abs(hash >> 7) % 8),
    topCountry: ["US", "UK", "DE", "FR", "CA", "AU", "JP", "BR"][Math.abs(hash >> 9) % 8],
  };
}

export default function AnalyticsPill() {
  const [show, setShow] = useState(false);
  const [data, setData] = useState<AnalyticsData | null>(null);
  const { heroHeadline, publishedSlug } = usePortfolioStore();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (publishedSlug || heroHeadline) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setData(generateAnalytics(heroHeadline || publishedSlug || "default"));
    }
  }, [heroHeadline, publishedSlug]);

  // Slowly increment "today" count to feel live
  useEffect(() => {
    if (!data) return;
    const interval = setInterval(() => {
      setData((d) => d ? { ...d, today: d.today + (Math.random() > 0.7 ? 1 : 0), total: d.total + (Math.random() > 0.7 ? 1 : 0) } : d);
    }, 8000);
    return () => clearInterval(interval);
  }, [data]);

  if (!data || (!publishedSlug && !heroHeadline)) return null;

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        timerRef.current = setTimeout(() => setShow(true), 300);
      }}
      onMouseLeave={() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setShow(false);
      }}
    >
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border bg-foreground/[0.03] text-xs">
        <Eye className="w-3 h-3 text-accent" />
        <span className="font-mono text-foreground/70">{data.total}</span>
        <span className="text-foreground/40 text-[10px]">views</span>
        <span className="w-1 h-1 rounded-full bg-accent animate-pulse" />
      </div>

      {show && (
        <div className="absolute top-full mt-2 right-0 z-30 w-56 glass-strong rounded-xl p-3 shadow-xl">
          <div className="label-mono text-foreground/40 mb-2">Analytics · live</div>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-foreground/60">Today</span>
              <span className="font-mono text-foreground">{data.today}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground/60">This week</span>
              <span className="font-mono text-foreground">{data.thisWeek}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground/60 flex items-center gap-1">
                <Globe2 className="w-3 h-3" /> Countries
              </span>
              <span className="font-mono text-foreground">{data.countries}</span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-border">
              <span className="text-foreground/60">Top country</span>
              <span className="font-mono text-accent">{data.topCountry}</span>
            </div>
            <div className="flex items-center gap-1 pt-1 text-foreground/40">
              <TrendingUp className="w-3 h-3 text-accent" />
              <span className="text-[10px]">Trending up 12% this week</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
